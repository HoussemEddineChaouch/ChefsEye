const tags = [
  { id: 1, text: "Transfer learning" },
  { id: 2, text: "Deep learning" },
  { id: 3, text: "Food cravings" },
  { id: 4, text: "Dish discovery" },
];

function About() {
  return (
    <div className="font-poppins mt-14 text-gray-900">
      <h1 className="font-bold mb-4">
        AI-powered Visual Food Recommendation Systems
      </h1>
      <div className="max-w-[600px] mx-auto text-sm text-justify leading-7">
        <p>
          Enhance personalized dining experiences by connecting food cravings
          with dish discovery. By analyzing visual patterns in food images,
          these systems instantly suggest meals that match a user’s taste
          preferences, revolutionizing how people explore and choose what to
          eat.
        </p>
        <div className="text-xs space-x-4 mt-4">
          {tags.map((tag) => (
            <span className="bg-gray-200 py-1 px-3" key={tag.id}>
              {tag.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
