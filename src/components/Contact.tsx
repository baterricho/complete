import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const teamFacebook = [
    {
      name: 'Edbert Isabelo',
      url: 'https://www.facebook.com/edbertisabelo.06',
    },
    {
      name: 'Richo Baterzal',
      url: 'https://www.facebook.com/richo.baterzal.1',
    },
    {
      name: 'Jonard Laurence Gaseno',
      url: 'https://www.facebook.com/renceganeso087',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-b from-[#111111] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-purple-400 uppercase tracking-wider">Get in Touch</span>
          <h2 className="mt-4 mb-4 text-white">Contact Us</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-white">Contact Information</h3>
            <p className="text-gray-400 mb-8">
              Feel free to reach out to us through any of the following methods. We're here to help!
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white mb-1">Email</h4>
                  <p className="text-gray-400">bombahyah@psu.edu.ph</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white mb-1">Phone</h4>
                  <p className="text-gray-400">009934171901</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white mb-1">Location</h4>
                  <p className="text-gray-400">PALAWAN STATE UNIVERSITY</p>
                </div>
              </div>

              {/* Facebook Links */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
                  <Facebook size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="text-white mb-2">Connect with us on Facebook</h4>
                  <div className="space-y-2">
                    {teamFacebook.map((member, index) => (
                      <a
                        key={index}
                        href={member.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-purple-400 hover:text-purple-300 transition-colors"
                      >
                        {member.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-[#111111] rounded-lg border border-gray-800">
              <p className="text-gray-400">
                <span className="text-purple-400">Team BOMBAHYAH</span><br />
                Palawan State University<br />
                Creating exceptional digital experiences
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#111111] border border-gray-800 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#111111] border border-gray-800 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#111111] border border-gray-800 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#111111] border border-gray-800 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                Send Message <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-gray-800 text-center text-gray-400">
        <p>&copy; 2024 Portfolio. All rights reserved.</p>
      </div>
    </section>
  );
}