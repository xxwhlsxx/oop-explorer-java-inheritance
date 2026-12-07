\# Research Review

\## OOP Explorer: An Interactive Java Inheritance and Polymorphism Learning Simulator



\### 1. Introduction



Object-oriented programming (OOP) is an important programming paradigm in computer science education. However, students may find it difficult to understand how object-oriented concepts work together, particularly inheritance, method overriding, constructors, and polymorphism.



OOP Explorer is proposed as an interactive learning simulator to help undergraduate computer science students understand Java inheritance and polymorphism through visual explanations, code examples, execution tracing, and interactive exercises.



This research review examines five academic publications related to Java inheritance, object-oriented programming misconceptions, method overloading, and polymorphism education.



\### 2. Review of Related Studies



\#### 2.1 Teaching Inheritance Concepts with Java (Schmolitzky, 2006)



\*\*Publication:\*\* ACM International Conference Proceeding Series  

\*\*DOI:\*\* https://doi.org/10.1145/1168054.1168084



This paper discusses the challenges of teaching inheritance in object-oriented programming. It highlights the complexity of dynamic binding, late-bound self-reference, subtype polymorphism, and method redefinition.



The author proposes separating inheritance into two major components: subtype polymorphism and implementation inheritance. This approach provides a more structured way to introduce inheritance concepts to students.



\*\*Relevance to OOP Explorer:\*\*



This study supports the use of separate learning stages for inheritance and polymorphism. The simulator will introduce parent and child classes before progressing to method overriding and dynamic method dispatch.



\#### 2.2 The Use of Overloading in Java Programs (Gil \& Lenz, 2010)



\*\*Publication:\*\* Lecture Notes in Computer Science  

\*\*DOI:\*\* https://doi.org/10.1007/978-3-642-14107-2\_25



This study examines the actual use of method overloading in Java programs by analysing a large code corpus containing more than 100,000 user-defined types.



The findings indicate that more than 14% of the methods examined were overloaded. The paper also discusses how overloading interacts with overriding and may produce confusing semantics.



\*\*Relevance to OOP Explorer:\*\*



This research supports including a comparison between method overloading and method overriding. Students will be able to examine Java code examples and identify the differences between compile-time method selection and runtime method overriding.



\#### 2.3 EnPoly: Workbench for Understanding Polymorphism in Strong Typed Object-Oriented Language (Matsuzawa et al., 2013)



\*\*Publication:\*\* Proceedings of the 21st International Conference on Computers in Education (ICCE 2013)



This paper introduces EnPoly, an educational workbench designed to help students understand polymorphism.



The tool uses animation to demonstrate object behaviour and visualisation to distinguish between method definitions and implementations. In a small experimental study involving 12 students, the experimental group improved in solving the assigned polymorphism programming task, while the control group showed no improvement.



\*\*Relevance to OOP Explorer:\*\*



This study supports the inclusion of animated visualisation and step-by-step execution tracing. The simulator will demonstrate how objects behave when superclass references refer to subclass objects.



\#### 2.4 Understanding the “this” Reference in Object Oriented Programming: Misconceptions, Conceptions, and Teaching Recommendations (Shmallo \& Ragonis, 2021)



\*\*Publication:\*\* Education and Information Technologies  

\*\*DOI:\*\* https://doi.org/10.1007/s10639-020-10265-6



This study investigates students' understanding of the `this` reference in object-oriented programming. The research involved 86 high school students and 77 college engineering students.



The findings revealed difficulties in understanding `this` as a reference to the current object and its usage in different programming contexts, including constructors and overloaded constructors.



\*\*Relevance to OOP Explorer:\*\*



This study supports including interactive explanations of the `this` keyword and constructor behaviour. The simulator will demonstrate how `this` refers to the current object and how constructors initialise object attributes.



\#### 2.5 Building a Model of Polymorphism Comprehension (Gross et al., 2022)



\*\*Publication:\*\* ASEE Annual Conference and Exposition, Conference Proceedings



This study investigates how students develop an understanding of polymorphism in object-oriented programming. Based on a case study involving ten students in an Object-Oriented CS2 course, the researchers developed a three-level model of polymorphism comprehension:



1\. Basic structured software design principles.

2\. Object-oriented abstraction principles.

3\. Object-oriented polymorphism principles.



The findings identified a significant gap between understanding object-oriented abstraction and understanding polymorphism. The paper highlights the importance of helping students progress from inheritance to substitutability.



\*\*Relevance to OOP Explorer:\*\*



This study supports a gradual learning sequence that connects inheritance, abstraction, and polymorphism. The simulator will include activities where students use subclass objects through superclass references.



\### 3. Research Synthesis



The five studies highlight several important considerations when designing an interactive Java OOP learning simulator.



| Identified learning consideration | Proposed simulator response |

|---|---|

| Inheritance and polymorphism involve several connected concepts | Organise learning into progressive modules |

| Overloading and overriding can be confusing | Provide comparison activities and code exercises |

| Students need to understand dynamic object behaviour | Include animated execution visualisation |

| Students may misunderstand `this` and constructors | Provide constructor and object-reference demonstrations |

| Understanding inheritance does not automatically mean understanding polymorphism | Include superclass-reference and subclass-object activities |



\### 4. Proposed Learning Features



Based on the reviewed studies, OOP Explorer will include the following proposed features:



1\. \*\*Class Relationship Explorer\*\* – Visualises parent and child classes and their inheritance relationships.

2\. \*\*Inheritance Learning Module\*\* – Explains `extends`, inherited attributes, and inherited methods.

3\. \*\*Constructor Execution Visualizer\*\* – Demonstrates constructor chaining, `super()`, and `this`.

4\. \*\*Method Overriding and Overloading Lab\*\* – Allows learners to compare and identify both concepts.

5\. \*\*Runtime Polymorphism Visualizer\*\* – Demonstrates dynamic method dispatch and superclass references to subclass objects.

6\. \*\*Interactive Knowledge Checks\*\* – Provides questions and explanations to assess students' understanding.

7\. \*\*Integrated Challenge\*\* – Combines inheritance, constructors, overriding, and polymorphism in a practical Java example.



\### 5. Conclusion



The reviewed studies indicate that understanding inheritance and polymorphism requires more than memorising Java syntax. Students need to understand object relationships, method behaviour, constructors, and the relationship between inheritance and polymorphism.



Therefore, OOP Explorer proposes a structured and interactive learning experience that combines visualisation, code examples, execution tracing, and practice activities. The simulator aims to help students develop a clearer understanding of Java inheritance and polymorphism.



\### 6. References



1\. Schmolitzky, A. (2006). Teaching inheritance concepts with Java. \*ACM International Conference Proceeding Series\*. https://doi.org/10.1145/1168054.1168084



2\. Gil, J. Y., \& Lenz, K. (2010). The use of overloading in Java programs. \*Lecture Notes in Computer Science\*. https://doi.org/10.1007/978-3-642-14107-2\_25



3\. Matsuzawa, Y., Ishikawa, Y., \& Sakai, S. (2013). EnPoly: Workbench for understanding polymorphism in strong typed object-oriented language. \*Proceedings of the 21st International Conference on Computers in Education\*.



4\. Shmallo, R., \& Ragonis, N. (2021). Understanding the “this” reference in object oriented programming: Misconceptions, conceptions, and teaching recommendations. \*Education and Information Technologies\*. https://doi.org/10.1007/s10639-020-10265-6



5\. Gross, J., Coogan, K., Heckman, S., \& de Oliveira, G. S. (2022). Building a model of polymorphism comprehension. \*ASEE Annual Conference and Exposition, Conference Proceedings\*.



\*Note: This is an initial research review based on the Scopus records and abstracts collected. Full publication metadata, page numbers, proceedings details, and any missing DOI information should be checked against the original publications before final submission.\*

