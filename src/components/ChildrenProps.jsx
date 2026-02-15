import React from "react";

/* ================= CARD COMPONENT ================= */

function Card({ children, text, color = "blue" }) {
  const colorStyles = {
    blue: "border-blue-500",
    red: "border-red-500",
    green: "border-green-500",
    yellow: "border-yellow-500",
  };

  return (
    <div
      className={`bg-white shadow-lg hover:shadow-2xl transition duration-300 rounded-xl border-t-4 ${colorStyles[color]} p-6 w-full`}
    >
      <h2 className="text-xl font-bold mb-4 text-gray-800">{text}</h2>
      <div className="text-gray-600 space-y-3">{children}</div>
    </div>
  );
}

/* ================= CONTAINER COMPONENT ================= */

function Container({ children, layout = "vertical" }) {
  const layoutStyles = {
    vertical: "flex flex-col gap-6",
    horizontal: "flex flex-row gap-6 flex-wrap",
    grid: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
  };

  return <div className={`mt-6 ${layoutStyles[layout]}`}>{children}</div>;
}

/* ================= MAIN COMPONENT ================= */

function ChildrenProps() {
  return (
    <section className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Children Props</h1>

      <p className=" mb-6">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Aperiam nihil culpa rem blanditiis at expedita.
      </p>

      <div>
        <h1 className="text-2xl font-semibold mb-4">CARD COMPONENT</h1>

        <Container layout="grid">
          {/* Card 1 */}
          <Card text="USER PROFILE" color="blue">
            <p>
              <strong>NAME:</strong> NAMAN NAGPAL
            </p>
            <p>
              <strong>EMAIL:</strong> NAMANNAGPAL@gmail.com
            </p>
            <p>
              <strong>PHONE NO.:</strong> 123456789
            </p>
          </Card>

          {/* Card 2 */}
          <Card text="USER PROFILE" color="green">
            <p>
              <strong>NAME:</strong> TUSHAR NAGPAL
            </p>
            <p>
              <strong>EMAIL:</strong> TUSHARNAGPAL@gmail.com
            </p>
            <p>
              <strong>PHONE NO.:</strong> 123456789
            </p>
          </Card>

          {/* Card 3 */}
          <Card text="QUICK ACTIONS" color="yellow">
            <div className="flex gap-3">
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
                Create New
              </button>

              <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition">
                View All
              </button>
            </div>
          </Card>
        </Container>
      </div>
    </section>
  );
}

export default ChildrenProps;
