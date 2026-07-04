



type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
};

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Espresso",
    description: "Rich and bold single-shot espresso.",
    price: "$5.50",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Creamy milk foam with premium espresso.",
    price: "$6.00",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
  },
  {
    id: 3,
    name: "Caramel Latte",
    description: "Smooth latte finished with caramel syrup.",
    price: "$7.50",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
  },
  {
    id: 4,
    name: "Mocha",
    description: "Chocolate blended with rich coffee.",
    price: "$7.00",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
  },
];

function Menu() {
  return (
    <section className="bg-[#FFF8F3] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.35em] text-[#8B4513] font-semibold text-sm">
            Our Menu
          </p>

          <h2 className="text-5xl font-bold text-[#3B2416] mt-3">
            Coffee Crafted With Love
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            Explore our carefully prepared coffee selections made from
            premium beans sourced around the world.
          </p>

        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {menuItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">

                <div className="flex justify-between items-center">

                  <h3 className="text-2xl font-bold text-[#3B2416]">
                    {item.name}
                  </h3>

                  <span className="text-[#8B4513] font-bold">
                    {item.price}
                  </span>

                </div>

                <p className="text-gray-600 mt-4 leading-7">
                  {item.description}
                </p>

                <button className="mt-6 w-full bg-[#8B4513] text-white py-3 rounded-xl hover:bg-[#A0522D] transition">
                  Order Now
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Menu;