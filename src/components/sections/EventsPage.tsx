import React, { useEffect } from "react";
import { Navigation } from "../layout/Navigation";
import { useFormPopup } from "../../hooks/useFormPopup";
import FormPopup from "../ui/FormPopup";
import Footer from "./Footer";

interface EventService {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

const EventsPage: React.FC = () => {
  const { openPopup } = useFormPopup();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const eventServices: EventService[] = [
    {
      id: "corporate-launches",
      title: "Corporate Launches/Exhibitions",
      description: "Give your brand the spotlight it deserves. We plan and execute launch events of your brand/product that create impact—premium setups, flawless coordination, and engaging experiences that leave a lasting impression on clients, partners, and media.",
      features: [
        "Premium event setups",
        "Flawless coordination",
        "Media management",
        "Client engagement experiences",
        "Brand spotlight positioning"
      ],
      icon: "🚀"
    },
    {
      id: "conferences",
      title: "Conferences",
      description: "From large-scale business conferences to intimate board meetings, we ensure every detail reflects professionalism. High-quality stage setups, AV arrangements, guest management, and seamless flow—designed to make your event stand out.",
      features: [
        "Professional stage setups",
        "Advanced AV arrangements",
        "Guest management",
        "Seamless event flow",
        "Business networking facilitation"
      ],
      icon: "🎯"
    },
    {
      id: "corporate-parties",
      title: "Corporate Parties",
      description: "Celebrate milestones with style. Whether it's an annual event, success party, or employee celebration, we curate vibrant themes, premium décor, entertainment, and smooth execution for a memorable experience.",
      features: [
        "Vibrant theme curation",
        "Premium décor",
        "Entertainment coordination",
        "Milestone celebrations",
        "Employee engagement activities"
      ],
      icon: "🎉"
    },
    {
      id: "marketing-branding",
      title: "Marketing & Branding",
      description: "We elevate your events with powerful branding solutions—premium designs, strategic visuals, and cohesive brand elements that ensure your event not only looks stunning but also communicates your brand identity effectively.",
      features: [
        "Premium design solutions",
        "Strategic visual branding",
        "Cohesive brand elements",
        "Brand identity communication",
        "Marketing integration"
      ],
      icon: "🎨"
    },
    {
      id: "weddings",
      title: "Weddings",
      description: "Timeless, elegant, and beautifully orchestrated. Our wedding management brings together stunning décor, curated themes, perfect coordination, and heartfelt moments—making each ceremony unforgettable for the couple and their families.",
      features: [
        "Stunning décor arrangements",
        "Curated wedding themes",
        "Perfect coordination",
        "Heartfelt moment creation",
        "Family-focused planning"
      ],
      icon: "💒"
    },
    {
      id: "engagement-ceremonies",
      title: "Engagement Ceremonies",
      description: "A perfect beginning to a beautiful journey. We design engagement ceremonies with refined décor, premium ambience, warm hospitality, and smooth event flow to set the right tone for the celebrations ahead.",
      features: [
        "Refined décor design",
        "Premium ambience creation",
        "Warm hospitality",
        "Smooth event flow",
        "Celebration tone setting"
      ],
      icon: "💍"
    },
    {
      id: "social-events",
      title: "Social Events",
      description: "Birthdays, anniversaries, family gatherings, or private celebrations—we create premium, personalised experiences with stylish décor, thoughtful details, and seamless event coordination that bring joy to every occasion.",
      features: [
        "Personalised experiences",
        "Stylish décor",
        "Thoughtful details",
        "Seamless coordination",
        "Joy-focused planning"
      ],
      icon: "🎊"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#587A33] to-[#4a6b2a] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-12">
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-wide"
              style={{ fontFamily: "Alta, sans-serif" }}
            >
              Event Management Services
            </h1>
            <p className="text-xl text-white/90 font-light max-w-4xl mx-auto leading-relaxed">
              From corporate launches to intimate celebrations, we create unforgettable experiences 
              with premium setups, flawless coordination, and attention to every detail
            </p>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Event Services</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We specialize in creating memorable experiences across corporate and personal events, 
              ensuring every detail reflects excellence and professionalism
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {eventServices.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold text-gray-800 group-hover:text-[#587A33] transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 bg-[#587A33] rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Our Event Services?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We bring years of expertise and a commitment to excellence in every event we manage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-[#587A33]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#587A33] transition-colors duration-300">
                <span className="text-3xl group-hover:text-white transition-colors duration-300">🎯</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Precision Planning</h3>
              <p className="text-gray-600">Every detail meticulously planned and executed to perfection</p>
            </div>

            <div className="text-center group">
              <div className="bg-[#587A33]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#587A33] transition-colors duration-300">
                <span className="text-3xl group-hover:text-white transition-colors duration-300">⭐</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Quality</h3>
              <p className="text-gray-600">High-quality setups, décor, and coordination services</p>
            </div>

            <div className="text-center group">
              <div className="bg-[#587A33]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#587A33] transition-colors duration-300">
                <span className="text-3xl group-hover:text-white transition-colors duration-300">🤝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Professional Team</h3>
              <p className="text-gray-600">Experienced professionals dedicated to your event's success</p>
            </div>

            <div className="text-center group">
              <div className="bg-[#587A33]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#587A33] transition-colors duration-300">
                <span className="text-3xl group-hover:text-white transition-colors duration-300">💡</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Creative Solutions</h3>
              <p className="text-gray-600">Innovative ideas and creative approaches for memorable events</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-[#587A33] to-[#4a6b2a] py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Create Your Perfect Event?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Let us bring your vision to life with our comprehensive event management services. 
            From concept to execution, we handle every detail so you can focus on what matters most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={openPopup}
              className="bg-white text-[#587A33] px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Get Event Quote →
            </button>
            <a
              href="tel:+919958100762"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[#587A33] transition-all duration-300 text-lg font-semibold"
            >
              Call Now: +91 9958100762
            </a>
          </div>
        </div>
      </div>

      <Footer />
      <FormPopup />

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `
      }} />
    </div>
  );
};

export default EventsPage;