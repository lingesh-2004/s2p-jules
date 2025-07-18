
interface TestimonialCardProps {
  name: string;
  designation: string;
  feedback: string;
  image: string;
}

const TestimonialCard = ({ name, designation, feedback, image }: TestimonialCardProps) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl hover-lift animate-fade-in">
      <div className="flex items-center mb-6">
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover mr-4 shadow-lg"
        />
        <div>
          <h3 className="font-bold text-s2p-dark-plum text-lg">
            {name}
          </h3>
          <p className="text-s2p-primary font-medium">
            {designation}
          </p>
        </div>
      </div>
      
      <p className="text-gray-700 leading-relaxed italic mb-4">
        "{feedback}"
      </p>
      
      <div className="flex text-s2p-primary">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-xl">★</span>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCard;
