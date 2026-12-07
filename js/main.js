
const modules = [
    {
        number: 1,
        title: "Introduction to Inheritance",
        description: "Understand parent and child classes and how inheritance works in Java.",
        level: "Beginner"
    },
    {
        number: 2,
        title: "Inherited Attributes and Methods",
        description: "Explore how subclasses inherit attributes and methods from their parent classes.",
        level: "Beginner"
    },
    {
        number: 3,
        title: "Access Modifiers",
        description: "Learn how public, protected and private members affect inheritance.",
        level: "Intermediate"
    },
    {
        number: 4,
        title: "Constructors and super()",
        description: "Understand constructors, constructor chaining and superclass initialization.",
        level: "Intermediate"
    },
    {
        number: 5,
        title: "Method Overriding",
        description: "Discover how subclasses provide their own implementations of inherited methods.",
        level: "Intermediate"
    },
    {
        number: 6,
        title: "Polymorphism and Dynamic Method Dispatch",
        description: "Explore how Java selects overridden methods at runtime.",
        level: "Advanced"
    },
    {
        number: 7,
        title: "Integrated Challenge",
        description: "Apply your knowledge of inheritance and polymorphism through a final challenge.",
        level: "Challenge"
    }
];

const moduleContainer = document.getElementById("module-container");

modules.forEach(module => {
    const moduleCard = document.createElement("div");

    moduleCard.classList.add("module-card");

    moduleCard.innerHTML = `
        <span class="module-number">MODULE ${module.number}</span>
        <h3>${module.title}</h3>
        <p>${module.description}</p>
        <span class="module-level">${module.level}</span>
        <button type="button" class="module-button">
            Explore Module
        </button>
    `;

    moduleContainer.appendChild(moduleCard);
});
