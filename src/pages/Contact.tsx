import React, { useState } from 'react';
import { Input } from '../components/common/Input';
import { Textarea } from '../components/common/Textarea';
import { Button } from '../components/common/Button';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, just show success message
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="container-custom py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          Contact Us
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Get In Touch</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Email</h3>
                <a
                  href="mailto:info@skyeclothing.lk"
                  className="text-gray-600 hover:text-black"
                >
                  info@skyeclothing.lk
                </a>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <a
                  href="tel:+94777555059"
                  className="text-gray-600 hover:text-black"
                >
                  +94 777 555 059
                </a>
              </div>

              <div>
                <h3 className="font-semibold mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/94777555059"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-black"
                >
                  Chat with us on WhatsApp
                </a>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Business Hours</h3>
                <p className="text-gray-600">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-600">Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                Thank you! We'll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />

                <Textarea
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />

                <Button type="submit" fullWidth>
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">How long does shipping take?</h3>
              <p className="text-gray-600">
                We typically ship orders within 1-2 business days. Delivery within
                Colombo takes 2-3 days, and island-wide delivery takes 3-5 days.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">What is your return policy?</h3>
              <p className="text-gray-600">
                We offer easy returns within 7 days of delivery. Items must be unused
                and in original condition with tags attached.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Do you offer cash on delivery?</h3>
              <p className="text-gray-600">
                Yes, we accept cash on delivery for all orders. You can also pay via
                bank transfer or online payment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};