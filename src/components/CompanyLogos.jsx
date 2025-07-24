const logos = [
    { name: "Google", src: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { name: "Amazon", src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
    { name: "Meta", src: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg" },
    { name: "Netflix", src: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
    { name: "Microsoft", src: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  ];
  
  const CompanyLogos = () => {
    return (
      <section className="py-10 bg-gray-100 dark:bg-gray-800">
        <h2 className="text-center text-xl font-semibold text-gray-700 dark:text-white mb-6">
          Trusted by leading companies
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-8 px-4">
          {logos.map((logo) => (
            <img
              key={logo.name}
              src={logo.src}
              alt={`${logo.name} logo`}
              className="h-10 grayscale hover:grayscale-0 transition duration-300"
            />
          ))}
        </div>
      </section>
    );
  };
  
  export default CompanyLogos;
  