import { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { supabase } from '../lib/supabase';
import BackButton from '../components/BackButton';

interface Testimonial {
  id: string;
  patient_name: string;
  rating: number;
  review_text: string;
  treatment_type: string | null;
  review_date: string;
  is_featured: boolean;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('review_date', { ascending: false });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading testimonials...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Patient Testimonials
            </h1>
            <p className="text-xl text-teal-50 max-w-3xl mx-auto">
              Read what our patients have to say about their experiences with BrainSave's
              innovative treatment programs
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-teal-600 mb-2">
                {testimonials.length}+
              </div>
              <div className="text-gray-600">Patient Reviews</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-teal-600 mb-2 flex items-center justify-center gap-2">
                5.0
                <Star className="w-8 h-8 fill-amber-400 text-amber-400" />
              </div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-teal-600 mb-2">98%</div>
              <div className="text-gray-600">Would Recommend</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BackButton />
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Featured Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {testimonials
              .filter((t) => t.is_featured)
              .map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border-t-4 border-teal-600"
                >
                  <Quote className="w-10 h-10 text-teal-600 mb-4 opacity-50" />
                  <div className="mb-4">{renderStars(testimonial.rating)}</div>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.review_text}"
                  </p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">
                      {testimonial.patient_name}
                    </div>
                    {testimonial.treatment_type && (
                      <div className="text-sm text-teal-600 mt-1">
                        {testimonial.treatment_type}
                      </div>
                    )}
                    <div className="text-sm text-gray-500 mt-1">
                      {formatDate(testimonial.review_date)}
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {/* All Reviews */}
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            All Patient Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials
              .filter((t) => !t.is_featured)
              .map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-2">
                        {testimonial.patient_name}
                      </div>
                      {renderStars(testimonial.rating)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {formatDate(testimonial.review_date)}
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-3">
                    "{testimonial.review_text}"
                  </p>
                  {testimonial.treatment_type && (
                    <div className="text-sm text-teal-600 font-medium">
                      {testimonial.treatment_type}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Your Journey to Wellness?
          </h2>
          <p className="text-xl text-teal-50 mb-8">
            Join the many patients who have found relief through our innovative treatment programs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-lg font-semibold rounded-lg text-white hover:bg-white hover:text-teal-600 transition-colors"
            >
              Schedule Consultation
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-lg font-semibold rounded-lg text-teal-600 hover:bg-teal-50 transition-colors"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
