// src/pages/AboutPage.jsx
import React, { useState, useEffect } from "react";
import { Shield, Gem, Heart, Award, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { apiService } from "../services/api";

const AboutPage = () => {
  const [aboutContent, setAboutContent] = useState(null);
  const [loading, setLoading] = useState(true);

  const stats = [
    {
      number: "25+",
      label: "Years of Excellence",
      icon: <Award className="w-8 h-8" />,
    },
    {
      number: "50K+",
      label: "Happy Customers",
      icon: <Users className="w-8 h-8" />,
    },
    {
      number: "100%",
      label: "Authentic Pieces",
      icon: <Gem className="w-8 h-8" />,
    },
    {
      number: "24/7",
      label: "Customer Support",
      icon: <Clock className="w-8 h-8" />,
    },
  ];

  const values = [
    {
      title: "Quality First",
      description:
        "We never compromise on quality. Every piece is crafted with precision and care.",
      icon: <Shield className="w-8 h-8" />,
    },
    {
      title: "Ethical Sourcing",
      description:
        "All our gemstones are ethically sourced from certified suppliers.",
      icon: <Heart className="w-8 h-8" />,
    },
    {
      title: "Master Craftsmanship",
      description:
        "Our artisans bring generations of expertise to every creation.",
      icon: <Award className="w-8 h-8" />,
    },
  ];

  // Fetch about page content from API
  useEffect(() => {
    const fetchAboutPage = async () => {
      try {
        console.log("Fetching about page...");
        const page = await apiService.getPageBySlug("about-us");
        console.log("About page data received:", page);

        // Check different possible data structures
        let content = null;
        if (page) {
          // If page has a data property (API wrapper)
          if (page.data) {
            content = page.data;
          }
          // If page is directly the data object
          else if (page.id || page.title) {
            content = page;
          }
          // If page is an array and has first item
          else if (Array.isArray(page) && page.length > 0) {
            content = page[0];
          }
        }

        console.log("Extracted content:", content);

        if (content) {
          setAboutContent(content);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching about page:", error);
        setLoading(false);
      }
    };

    fetchAboutPage();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-16 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-96 mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="text-center bg-white rounded-2xl p-6 shadow-lg"
              >
                <div className="h-8 w-8 bg-gray-200 rounded mx-auto mb-3 animate-pulse"></div>
                <div className="h-8 bg-gray-200 rounded w-20 mx-auto mb-2 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-24 mx-auto animate-pulse"></div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            <div className="h-96 bg-gray-200 rounded-2xl animate-pulse"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-64 animate-pulse"></div>
              <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-4">
            {aboutContent?.title || "Our Story"}
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            {aboutContent?.meta_description ||
              "Crafting timeless elegance since 1998, each piece tells a unique story of love, heritage, and exceptional artistry."}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="text-center bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-accent flex justify-center mb-3">
                {stat.icon}
              </div>
              <div className="font-serif text-3xl font-bold text-primary">
                {stat.number}
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            {aboutContent?.featured_image ? (
              <img
                src={aboutContent.featured_image}
                alt={aboutContent.title || "About us"}
                className="rounded-2xl shadow-xl w-full"
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop";
                }}
              />
            ) : (
              <img
                src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop"
                alt="Our workshop"
                className="rounded-2xl shadow-xl w-full"
              />
            )}
          </div>
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-bold text-primary">
              A Legacy of Excellence
            </h2>
            {aboutContent?.content ? (
              <div
                className="text-muted-foreground prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: aboutContent.content }}
              />
            ) : (
              <>
                <p className="text-muted-foreground">
                  Founded in 1998, JewelReact began with a simple mission: to
                  create jewelry that captures life's most precious moments.
                  What started as a small workshop has grown into a beloved
                  brand trusted by thousands worldwide.
                </p>
                <p className="text-muted-foreground">
                  Each piece in our collection is meticulously handcrafted by
                  master artisans who pour their heart and soul into every
                  detail. From the initial sketch to the final polish, we ensure
                  that every creation meets our uncompromising standards of
                  quality and beauty.
                </p>
                <p className="text-muted-foreground">
                  We believe that jewelry is more than just an accessory—it's a
                  symbol of love, commitment, and personal expression. That's
                  why we go above and beyond to create pieces that will be
                  treasured for generations.
                </p>
              </>
            )}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl font-bold text-primary text-center mb-8">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="text-center bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-accent flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="font-semibold text-primary text-lg mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 text-center text-white">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-4">
            Experience the JewelReact Difference
          </h2>
          <p className="mb-6">
            Explore our collection and find the perfect piece that speaks to
            your heart.
          </p>
          <Link
            to="/collection/all"
            className="inline-block bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-accent hover:text-white transition"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
