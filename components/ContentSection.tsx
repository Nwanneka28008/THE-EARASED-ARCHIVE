
import React from 'react';

interface ContentSectionProps {
  title: string;
  paragraphs: string[];
  imageUrl: string;
}

const ContentSection: React.FC<ContentSectionProps> = ({ title, paragraphs, imageUrl }) => {
  return (
    <section className="border-t border-gray-700 pt-8">
      <h2 className="sans-serif text-3xl font-bold text-red-400 mb-6">{title}</h2>
      
      <div className="md:flex md:gap-8 items-start">
        <div className="prose prose-invert prose-p:text-gray-300 prose-p:leading-relaxed max-w-none space-y-4 flex-1">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        
        {imageUrl && (
          <div className="mt-6 md:mt-0 md:w-1/3 flex-shrink-0">
            <img 
              src={imageUrl} 
              alt={title}
              className="rounded-lg shadow-lg object-cover w-full h-auto filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default ContentSection;
