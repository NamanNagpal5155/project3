import "./App.css";
import BasicProps from "./components/BasicProps";
import ChildrenProps from "./components/ChildrenProps";
import ResProps from "./components/ResProps";
import ThemeToggler, {
  Themeprovider,
  usetheme,
} from "./components/ThemeToggler";
import ComplexProps from "./components/ComplexProps";

// ✅ Navigation
function Navigation({ section }) {
  const { isDark } = usetheme();

  return (
    <div
      className={`sticky top-0 z-50 shadow-lg transition-all duration-300 ${
        isDark ? "bg-gray-900" : "bg-blue-100"
      }`}
    >
      <div className="flex flex-wrap gap-3 p-4 justify-center">
        {section.map((item) => (
          <button
            key={item.id}
            className={`px-5 py-2 rounded-xl font-semibold transition-all duration-200 ${
              isDark
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-purple-500 text-white hover:bg-purple-600"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ✅ Wrapper Card Component
function ThemedCard({ children }) {
  const { isDark } = usetheme();

  return (
    <div
      className={`p-6 rounded-xl shadow-md transition-all duration-300 ${
        isDark ? "bg-gray-800 text-white" : "bg-white text-gray-800"
      }`}
    >
      {children}
    </div>
  );
}

// ✅ Main Content
function Content({ section }) {
  const { isDark } = usetheme();

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        isDark
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-br from-blue-50 to-purple-50 text-black"
      }`}
    >
      <Navigation section={section} />

      <div className="max-w-5xl mx-auto px-6 py-14 text-center">
        <header className="space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
            REACT PROPS EXPLAIN
          </h1>

          <p
            className={`text-lg md:text-xl ${
              isDark ? "text-gray-300" : "text-gray-600"
            }`}
          >
            A Comprehensive Guide To Explain React Props
          </p>
        </header>

        <div className="space-y-10 text-left">
          <ThemedCard>
            <BasicProps />
          </ThemedCard>

          <ThemedCard>
            <ComplexProps />
          </ThemedCard>

          <ThemedCard>
            <ChildrenProps />
          </ThemedCard>

          <ThemedCard>
            <ResProps />
          </ThemedCard>

          <ThemedCard>
            <ThemeToggler />
          </ThemedCard>
        </div>
      </div>
    </div>
  );
}

// ✅ App Component
function App() {
  const section = [
    { id: "basic", label: "basicProps" },
    { id: "children", label: "childrenProps" },
    { id: "ref", label: "refProps" },
    { id: "theme", label: "themeProps" },
    { id: "complex", label: "complexProps" },
  ];

  return (
    <Themeprovider>
      <Content section={section} />
    </Themeprovider>
  );
}

export default App;
