import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Heart, Users, Award, Shield, Calendar, Video, Clock, CheckCircle } from 'lucide-react';

export default function GanaaWellness() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: "Addiction Treatment",
      description: "Comprehensive care for alcohol, drugs, gambling, and screen addiction with evidence-based methods and 12-step programs.",
      icon: Shield
    },
    {
      title: "Adult Psychiatric Care",
      description: "Personalized treatment for anxiety, depression, bipolar disorder, schizophrenia, and OCD with expert support.",
      icon: Heart
    },
    {
      title: "Elderly Mental Health",
      description: "Specialized treatment for dementia, depression, and anxiety, enhancing quality of life in later years.",
      icon: Users
    },
    {
      title: "Child Psychiatry",
      description: "Tailored approach for childhood disorders including ADHD, anxiety, and depression in a supportive environment.",
      icon: Award
    }
  ];

  const testimonials = [
    {
      text: "Very safe and unarming. The staff is courteous and takes care of even little details. It breaks the mould of a rehab center and caters to the overall mental health.",
      author: "Anonymous"
    },
    {
      text: "RehabX's entire team is blessed with knowledge and experience that can handle worst of the cases like a cake walk. It's a place where divinity dwells and people with no hope can get a new life.",
      author: "Anonymous"
    },
    {
      text: "Excellent place to regain your mental strength. They have exceptional and very perseverant doctors and therapists. Food, hospitality, atmosphere are the best.",
      author: "Anonymous"
    },
    {
      text: "One of the best rehab centers I've seen. Very warm and affectionate staff. Most enthralling part is the location, with lots of greens, birds and peacocks chirping.",
      author: "Anonymous"
    }
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    
    // Create Google Calendar event link
    const eventTitle = encodeURIComponent(`Consultation with ${bookingForm.name}`);
    const eventDetails = encodeURIComponent(
      `Name: ${bookingForm.name}\nEmail: ${bookingForm.email}\nPhone: ${bookingForm.phone}\nMessage: ${bookingForm.message}\n\nGoogle Meet link will be sent via email.`
    );
    const eventDate = bookingForm.date.replace(/-/g, '');
    const eventTime = bookingForm.time.replace(':', '') + '00';
    
    // Calculate end time (1 hour session)
    const [hours, minutes] = bookingForm.time.split(':');
    const endHours = String(parseInt(hours) + 1).padStart(2, '0');
    const endTime = `${endHours}${minutes}00`;
    
    // Google Calendar URL
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&details=${eventDetails}&dates=${eventDate}T${eventTime}/${eventDate}T${endTime}&sf=true`;
    
    // Show success message
    setBookingSuccess(true);
    
    // Open Google Calendar in new tab after 1 second
    setTimeout(() => {
      window.open(googleCalendarUrl, '_blank');
      
      // Reset form and close modal after 3 seconds
      setTimeout(() => {
        setBookingSuccess(false);
        setShowBookingModal(false);
        setBookingForm({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          message: ''
        });
      }, 3000);
    }, 1000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-emerald-600">RehabX</div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-emerald-600 transition">Home</a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 transition">About</a>
              <a href="#services" className="text-gray-700 hover:text-emerald-600 transition">Services</a>
              <a href="#video" className="text-gray-700 hover:text-emerald-600 transition">Videos</a>
              <a href="#testimonials" className="text-gray-700 hover:text-emerald-600 transition">Testimonials</a>
              <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition">Contact</a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2">
              <a href="#home" className="block text-gray-700 hover:text-emerald-600 py-2">Home</a>
              <a href="#about" className="block text-gray-700 hover:text-emerald-600 py-2">About</a>
              <a href="#services" className="block text-gray-700 hover:text-emerald-600 py-2">Services</a>
              <a href="#video" className="block text-gray-700 hover:text-emerald-600 py-2">Videos</a>
              <a href="#testimonials" className="block text-gray-700 hover:text-emerald-600 py-2">Testimonials</a>
              <a href="#contact" className="block text-gray-700 hover:text-emerald-600 py-2">Contact</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                Your Journey to <span className="text-emerald-600">Wellness</span> Starts Here
              </h1>
              <p className="text-xl text-gray-600">
                At RehabX, you're never alone – your healing journey starts with a team that genuinely cares. With years of experience and the trust of patients, we support you every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center"
                >
                  <Calendar className="mr-2" size={20} />
                  Book 1:1 Consultation
                </button>
                <button className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg hover:bg-emerald-50 transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl h-96 flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
              REHABX
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-bold text-gray-900">Book Your Consultation</h3>
                <button 
                  onClick={() => {
                    setShowBookingModal(false);
                    setBookingSuccess(false);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </button>
              </div>

              {bookingSuccess ? (
                <div className="text-center py-12">
                  <CheckCircle className="text-emerald-600 mx-auto mb-4" size={64} />
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h4>
                  <p className="text-gray-600 mb-4">
                    Opening Google Calendar to add your appointment...
                  </p>
                  <p className="text-sm text-gray-500">
                    A Google Meet link will be sent to your email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={bookingForm.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={bookingForm.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={bookingForm.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={bookingForm.date}
                        onChange={handleInputChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Time *
                      </label>
                      <input
                        type="time"
                        name="time"
                        value={bookingForm.time}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={bookingForm.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Tell us briefly about your concerns..."
                    ></textarea>
                  </div>

                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <div className="flex items-start">
                      <Video className="text-emerald-600 mr-3 mt-1 flex-shrink-0" size={20} />
                      <div className="text-sm text-gray-700">
                        <strong>What to expect:</strong> After booking, you'll receive a Google Meet link via email. 
                        Our expert will connect with you for a confidential 1-hour consultation session.
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 text-white px-8 py-4 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center text-lg font-semibold"
                  >
                    <Calendar className="mr-2" size={20} />
                    Confirm Booking
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Mental Health Care</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide care across all age groups—from children to the elderly—treating both addiction and psychiatric disorders with compassion and expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-emerald-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Evidence-Based Treatment</h3>
              <p className="text-gray-600">Medication-assisted treatment, holistic therapies, and counseling for individuals and families.</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-emerald-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-gray-600">Years of experience with a team that genuinely cares about your recovery journey.</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-emerald-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Safe Environment</h3>
              <p className="text-gray-600">Serene natural surroundings providing a sanctuary for healing and transformation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Specialized care tailored to your unique needs</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
                  <Icon className="text-emerald-600 mb-4" size={40} />
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Learn More About Mental Health</h2>
            <p className="text-xl text-gray-600">Watch our informative videos on mental wellness and recovery</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Video 1 */}
            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-lg">
              <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/XJEFLEPkd1Y?si=hUmAY9hkx6MZm7kn&start=1"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                ></iframe>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-100 to-teal-100 hidden flex-col items-center justify-center p-8">
                  <div className="bg-white rounded-full p-6 mb-4 shadow-lg">
                    <Video className="text-emerald-600" size={48} />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">Video Content</h4>
                  <p className="text-gray-600 text-center mb-4">Understanding Mental Health</p>
                  <a
                    href="https://www.youtube.com/watch?v=XJEFLEPkd1Y"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Understanding Mental Health</h3>
                <p className="text-gray-600">Learn about the importance of mental health and how to recognize signs of distress.</p>
              </div>
            </div>

            {/* Video 2 */}
            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-lg">
              <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/XJEFLEPkd1Y?si=hUmAY9hkx6MZm7kn&start=1"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">The Path to Recovery</h3>
                <p className="text-gray-600">Discover stories of hope and healing from those who've walked the recovery journey.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Features */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Book a 1:1 Consultation?</h2>
            <p className="text-xl opacity-90">Private, secure, and convenient sessions from the comfort of your home</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Google Meet Integration</h3>
              <p className="opacity-90">Secure video consultations with our experts via Google Meet</p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Scheduling</h3>
              <p className="opacity-90">Book directly to your Google Calendar with automatic reminders</p>
            </div>

            <div className="text-center">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Flexible Timing</h3>
              <p className="opacity-90">Choose a time that works best for you</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => setShowBookingModal(true)}
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition font-semibold text-lg"
            >
              Schedule Your Consultation Now
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600">Real stories from real people</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-emerald-50 p-8 rounded-xl">
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-emerald-600 font-semibold">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Take the First Step Today</h2>
          <p className="text-xl mb-8">
            The journey to recovery starts with a single step. Don't wait another day to start your healing journey. Contact us now for a confidential consultation.
          </p>
          <button 
            onClick={() => setShowBookingModal(true)}
            className="bg-white text-emerald-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold"
          >
            Book Consultation Now
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600">We're here to help you start your journey</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <Phone className="text-emerald-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Phone</h3>
              <p className="text-gray-600">+91 XXX-XXX-XXXX</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <Mail className="text-emerald-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-gray-600">contact@rehabx.in</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <MapPin className="text-emerald-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Location</h3>
              <p className="text-gray-600">India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400 mb-4">RehabX</div>
            <p className="text-gray-400 mb-4">Luxury Mental Health & Rehab Centers in India</p>
            <p className="text-gray-500 text-sm">© 2024 RehabX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}