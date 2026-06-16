// src/pages/TermsPage.jsx
import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";

const TermsPage = () => {
  const [termsContent, setTermsContent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch terms and conditions page content from API
  useEffect(() => {
    const fetchTermsPage = async () => {
      try {
        console.log("Fetching terms and conditions page...");
        const page = await apiService.getPageBySlug("term-and-condition");
        console.log("Terms page data received:", page);
        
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
          setTermsContent(content);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching terms page:", error);
        setLoading(false);
      }
    };
    
    fetchTermsPage();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-16 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-96 mx-auto animate-pulse"></div>
          </div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!termsContent) {
    return (
      <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-muted-foreground">Terms and conditions content not available.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-background to-silk py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-4">
            {termsContent.title || "Terms and Conditions"}
          </h1>
          {termsContent.meta_description && (
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              {termsContent.meta_description}
            </p>
          )}
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          {termsContent.content ? (
            <div 
              className="text-muted-foreground prose prose-lg max-w-none
                prose-headings:text-primary prose-headings:font-serif
                prose-h1:text-3xl prose-h1:font-bold prose-h1:mb-4
                prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-8 prose-h2:mb-4
                prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-6 prose-h3:mb-3
                prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-4
                prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-4
                prose-ol:list-decimal prose-ol:pl-6 prose-ol:mb-4
                prose-li:text-muted-foreground prose-li:mb-2
                prose-strong:text-primary prose-strong:font-semibold
                prose-a:text-accent prose-a:hover:text-primary prose-a:transition-colors"
              dangerouslySetInnerHTML={{ __html: termsContent.content }}
            />
          ) : (
            <p className="text-muted-foreground">No content available.</p>
          )}
        </div>

        {/* Last Updated Info */}
        {termsContent.updated_at && (
          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground">
              Last Updated: {new Date(termsContent.updated_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TermsPage;