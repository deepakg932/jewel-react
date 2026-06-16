import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    { icon: <MapPin className="w-6 h-6" />, title: "Visit Us", details: "5th Avenue, New York, NY 10001, USA" },
    { icon: <Phone className="w-6 h-6" />, title: "Call Us", details: "+1 (234) 567-8900", action: "tel:+12345678900" },
    { icon: <Mail className="w-6 h-6" />, title: "Email Us", details: "hello@jewelreact.com", action: "mailto:hello@jewelreact.com" },
    { icon: <Clock className="w-6 h-6" />, title: "Business Hours", details: "Mon-Fri: 9AM-6PM | Sat: 10AM-4PM" },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">We'd love to hear from you. Our team is here to assist with any questions or inquiries.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="font-serif text-2xl font-bold text-primary mb-6">Send us a Message</h2>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email *</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Subject *</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.subject} 
                    onChange={(e) => setFormData({...formData, subject: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message *</label>
                  <textarea 
                    rows={5} 
                    required 
                    value={formData.message} 
                    onChange={(e) => setFormData({...formData, message: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none" 
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">Thank you for reaching out. We'll respond within 24 hours.</p>
              </div>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-lg flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-primary text-lg mb-1">{info.title}</h3>
                  {info.action ? (
                    <a href={info.action} className="text-muted-foreground hover:text-primary transition">
                      {info.details}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{info.details}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Map */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-semibold text-primary text-lg mb-3">Find Us</h3>
              <div className="rounded-xl overflow-hidden h-64 bg-gray-200 flex items-center justify-center">
                <p className="text-muted-foreground">📍 Google Maps Integration</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-primary text-center mb-6">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4">
              <h4 className="font-semibold text-primary mb-1">How long does shipping take?</h4>
              <p className="text-sm text-muted-foreground">Free shipping takes 5-7 business days. Express shipping available for 2-3 days.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h4 className="font-semibold text-primary mb-1">Do you offer returns?</h4>
              <p className="text-sm text-muted-foreground">Yes, we offer 30-day easy returns for unused items in original packaging.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h4 className="font-semibold text-primary mb-1">Are your diamonds certified?</h4>
              <p className="text-sm text-muted-foreground">Yes, all diamonds above 0.5ct come with GIA certification.</p>
            </div>
            <div className="bg-white rounded-xl p-4">
              <h4 className="font-semibold text-primary mb-1">Do you offer custom designs?</h4>
              <p className="text-sm text-muted-foreground">Absolutely! Contact our design team for custom jewelry consultations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;