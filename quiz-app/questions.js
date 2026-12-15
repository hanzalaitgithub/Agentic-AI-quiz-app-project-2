/* Question bank for Quizly. Loaded as a classic script so the app works from file://. */
(function () {
  const bank = [];
  const add = (subject, difficulty, question, options, answer, explanation) => {
    bank.push({
      id: bank.length + 1,
      subject,
      difficulty,
      question,
      options,
      answer,
      explanation,
    });
  };

  /* ---------------------------- Computer Science ---------------------------- */
  add('cs', 'easy', 'What does HTML stand for?',
    ['Hyper Text Markup Language', 'Hyper Tabular Markup Language', 'High Text Markup Language', 'Hyperlink and Text Markup Language'], 0,
    'HTML is the standard markup language used to structure content on the web.');
  add('cs', 'easy', 'Which data structure follows LIFO (last in, first out)?',
    ['Queue', 'Stack', 'Linked list', 'Tree'], 1,
    'A stack removes the most recently added element first, like a stack of plates.');
  add('cs', 'easy', 'What is the binary representation of the decimal number 10?',
    ['1010', '1100', '1001', '1110'], 0,
    '10 = 8 + 2, which is 1010 in binary.');
  add('cs', 'easy', 'Which language is primarily used to style web pages?',
    ['JavaScript', 'SQL', 'CSS', 'Python'], 2,
    'CSS (Cascading Style Sheets) controls the presentation of HTML documents.');
  add('cs', 'easy', 'What does CPU stand for?',
    ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Unit'], 0,
    'The CPU executes instructions and is the main processing component of a computer.');
  add('cs', 'medium', 'What is the average time complexity of binary search on a sorted array?',
    ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1,
    'Binary search halves the search space on each step, giving O(log n).');
  add('cs', 'medium', 'Which protocol is commonly used to send email from a client to a server?',
    ['HTTP', 'FTP', 'SMTP', 'SNMP'], 2,
    'SMTP (Simple Mail Transfer Protocol) handles outgoing mail delivery.');
  add('cs', 'medium', 'In object-oriented programming, what is encapsulation?',
    ['Hiding internal details while exposing a public interface', 'Creating a copy of an object', 'Inheriting methods from a parent class', 'Calling the same function with different arguments'], 0,
    'Encapsulation bundles data with the methods that operate on it and restricts direct access.');
  add('cs', 'medium', 'What is the purpose of a foreign key in a relational database?',
    ['To index a table for faster reads', 'To uniquely identify a row in its own table', 'To link rows between two tables', 'To encrypt stored values'], 2,
    'A foreign key references the primary key of another table, enforcing referential integrity.');
  add('cs', 'medium', 'Which sorting algorithm has average O(n log n) performance and is stable?',
    ['Quick sort', 'Heap sort', 'Merge sort', 'Selection sort'], 2,
    'Merge sort is stable and runs in O(n log n) time in all cases.');
  add('cs', 'hard', 'What is a deadlock?',
    ['A program that crashes on startup', 'A cycle where processes wait for resources held by each other', 'A memory leak that fills RAM', 'A race condition in a single thread'], 1,
    'In a deadlock, each process holds a resource and waits for another held by a different process.');
  add('cs', 'hard', 'In a hash table, what is a collision?',
    ['Two keys hashing to the same index', 'A hash function returning a negative number', 'A table growing beyond its capacity', 'Two threads writing at the same time'], 0,
    'Collisions occur when different keys map to the same bucket and must be resolved, e.g. by chaining.');
  add('cs', 'hard', 'What does REST stand for?',
    ['Representational State Transfer', 'Remote Standard Transfer', 'Reliable Event State Transfer', 'Resource Exchange Service Tool'], 0,
    'REST is an architectural style for web APIs introduced by Roy Fielding.');
  add('cs', 'hard', 'Which algorithm finds shortest paths even with negative edge weights (but no negative cycles)?',
    ['Dijkstra’s algorithm', 'Bellman–Ford algorithm', 'Kruskal’s algorithm', 'A* search'], 1,
    'Bellman–Ford relaxes all edges repeatedly and therefore handles negative weights.');
  add('cs', 'hard', 'What is the key difference between a process and a thread?',
    ['Threads do not consume CPU time', 'A process is always single-threaded', 'Threads of one process share its memory space', 'Processes cannot communicate with each other'], 2,
    'Threads within the same process share code, data, and resources, but have their own stack and registers.');

  /* --------------------------------- Mathematics -------------------------------- */
  add('math', 'easy', 'What is the derivative of x² with respect to x?',
    ['x', '2x', 'x³', '2'], 1,
    'By the power rule, d/dx (xⁿ) = n·xⁿ⁻¹, so d/dx (x²) = 2x.');
  add('math', 'easy', 'What is the value of π (pi) to two decimal places?',
    ['3.14', '3.16', '2.71', '4.13'], 0,
    'π ≈ 3.14159, so to two decimal places it is 3.14.');
  add('math', 'easy', 'Solve for x: 2x + 5 = 15',
    ['x = 3', 'x = 5', 'x = 10', 'x = 20'], 1,
    'Subtract 5 from both sides to get 2x = 10, then divide by 2.');
  add('math', 'easy', 'What is the area of a rectangle with length 8 and width 3?',
    ['11', '24', '16', '22'], 1,
    'Area = length × width = 8 × 3 = 24 square units.');
  add('math', 'easy', 'Which of these numbers is prime?',
    ['15', '17', '21', '27'], 1,
    '17 has no divisors other than 1 and itself.');
  add('math', 'medium', 'What is the indefinite integral of 2x with respect to x?',
    ['x² + C', '2x² + C', 'x + C', 'x³ + C'], 0,
    'The antiderivative of 2x is x², plus a constant of integration C.');
  add('math', 'medium', 'What is the probability of rolling a 4 on a fair six-sided die?',
    ['1/2', '1/4', '1/6', '1/3'], 2,
    'There is one favorable outcome out of six equally likely outcomes.');
  add('math', 'medium', 'What is the mean of the numbers 4, 8, 10, and 14?',
    ['8', '9', '10', '12'], 1,
    'The sum is 36 and there are 4 values, so the mean is 36 ÷ 4 = 9.');
  add('math', 'medium', 'What is the slope of the line through (1, 2) and (3, 8)?',
    ['2', '3', '4', '6'], 1,
    'Slope = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.');
  add('math', 'medium', 'What is log₁₀(1000)?',
    ['2', '3', '10', '100'], 1,
    'Because 10³ = 1000, the base-10 logarithm is 3.');
  add('math', 'hard', 'What is the limit of sin(x)/x as x approaches 0?',
    ['0', '1', '∞', 'Undefined'], 1,
    'This standard limit equals 1 and can be shown with the squeeze theorem.');
  add('math', 'hard', 'What is the determinant of the matrix [[1, 2], [3, 4]]?',
    ['-2', '2', '10', '-10'], 0,
    'det = (1 × 4) − (2 × 3) = 4 − 6 = −2.');
  add('math', 'hard', 'What is the value of e^(iπ) + 1?',
    ['0', '1', '-1', 'π'], 0,
    'Euler’s identity states e^(iπ) + 1 = 0.');
  add('math', 'hard', 'Standard deviation is a measure of what?',
    ['Central tendency', 'Spread or dispersion of data', 'The shape of a distribution only', 'Sample size'], 1,
    'Standard deviation quantifies how far data points typically are from the mean.');
  add('math', 'hard', 'If f(x) = x³, what is f′(2)?',
    ['4', '6', '8', '12'], 3,
    'f′(x) = 3x², so f′(2) = 3 × 4 = 12.');

  /* ---------------------------------- Biology ---------------------------------- */
  add('bio', 'easy', 'Which organelle is known as the powerhouse of the cell?',
    ['Nucleus', 'Mitochondrion', 'Ribosome', 'Golgi apparatus'], 1,
    'Mitochondria produce most of the cell’s ATP through cellular respiration.');
  add('bio', 'easy', 'What is the basic structural and functional unit of life?',
    ['Atom', 'Molecule', 'Cell', 'Tissue'], 2,
    'All living organisms are made of one or more cells.');
  add('bio', 'easy', 'Which blood cells carry oxygen throughout the body?',
    ['White blood cells', 'Platelets', 'Red blood cells', 'Neutrophils'], 2,
    'Red blood cells contain hemoglobin, which binds oxygen.');
  add('bio', 'easy', 'What process do plants use to make their own food?',
    ['Respiration', 'Photosynthesis', 'Fermentation', 'Transpiration'], 1,
    'Photosynthesis converts light energy into chemical energy stored in glucose.');
  add('bio', 'easy', 'How many chromosomes are in a typical human somatic (body) cell?',
    ['23', '46', '48', '92'], 1,
    'Human body cells are diploid: 23 pairs, or 46 chromosomes total.');
  add('bio', 'medium', 'Which enzyme unwinds the DNA double helix during replication?',
    ['DNA polymerase', 'Helicase', 'Ligase', 'Primase'], 1,
    'Helicase breaks the hydrogen bonds between the two DNA strands.');
  add('bio', 'medium', 'Where does protein synthesis take place in a cell?',
    ['Nucleus', 'Smooth ER', 'Ribosome', 'Lysosome'], 2,
    'Ribosomes translate mRNA into chains of amino acids.');
  add('bio', 'medium', 'What is osmosis?',
    ['Movement of water across a semipermeable membrane', 'Movement of ions against a gradient', 'Division of the nucleus', 'Breakdown of glucose for energy'], 0,
    'Osmosis is the diffusion of water from lower to higher solute concentration through a selective membrane.');
  add('bio', 'medium', 'Which organelle contains chlorophyll?',
    ['Mitochondrion', 'Chloroplast', 'Vacuole', 'Peroxisome'], 1,
    'Chloroplasts house chlorophyll and carry out photosynthesis in plant cells.');
  add('bio', 'medium', 'What is the functional unit of the kidney?',
    ['Alveolus', 'Nephron', 'Neuron', 'Capillary'], 1,
    'Each kidney contains about a million nephrons that filter blood and form urine.');
  add('bio', 'hard', 'What is the role of transfer RNA (tRNA)?',
    ['Store genetic information', 'Carry amino acids to the ribosome', 'Unwind DNA during replication', 'Form the structural framework of the cell'], 1,
    'tRNA matches mRNA codons and delivers the corresponding amino acid.');
  add('bio', 'hard', 'During which phase of mitosis do sister chromatids separate?',
    ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], 2,
    'In anaphase, spindle fibers pull sister chromatids toward opposite poles.');
  add('bio', 'hard', 'What is apoptosis?',
    ['Uncontrolled cell division', 'Programmed cell death', 'Cell fusion', 'DNA repair'], 1,
    'Apoptosis is an orderly, genetically controlled process of cell death.');
  add('bio', 'hard', 'What type of bond links amino acids in a protein?',
    ['Hydrogen bond', 'Ionic bond', 'Peptide bond', 'Disulfide bridge'], 2,
    'A peptide bond forms between the carboxyl group of one amino acid and the amino group of another.');
  add('bio', 'hard', 'In humans, mitochondrial DNA is inherited from which parent?',
    ['The father only', 'The mother only', 'Both equally', 'Whichever parent contributes the Y chromosome'], 1,
    'The egg supplies the mitochondria in the zygote, so mtDNA is maternally inherited.');

  /* ---------------------------------- Physics ---------------------------------- */
  add('phys', 'easy', 'What is the SI unit of force?',
    ['Joule', 'Watt', 'Newton', 'Pascal'], 2,
    'One newton is the force needed to accelerate 1 kg by 1 m/s².');
  add('phys', 'easy', 'Approximately what is the speed of light in a vacuum?',
    ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '1.5 × 10⁸ m/s'], 1,
    'The speed of light c is about 299,792,458 m/s.');
  add('phys', 'easy', 'Newton’s first law is also known as the law of what?',
    ['Inertia', 'Universal gravitation', 'Action and reaction', 'Conservation of energy'], 0,
    'It states that an object stays at rest or in uniform motion unless acted on by a net force.');
  add('phys', 'easy', 'What is the SI unit of electric current?',
    ['Volt', 'Ohm', 'Ampere', 'Coulomb'], 2,
    'The ampere (A) measures the flow of electric charge.');
  add('phys', 'easy', 'What is the approximate acceleration due to gravity at Earth’s surface?',
    ['1.6 m/s²', '9.8 m/s²', '19.6 m/s²', '98 m/s²'], 1,
    'Standard gravity is about 9.81 m/s² near sea level.');
  add('phys', 'medium', 'Which formula gives kinetic energy?',
    ['mgh', '½mv²', 'mv', 'F × d'], 1,
    'Kinetic energy = ½ × mass × velocity squared.');
  add('phys', 'medium', 'What does Ohm’s law state?',
    ['V = I / R', 'V = I × R', 'P = I × V', 'E = mc²'], 1,
    'Voltage equals current multiplied by resistance for an ohmic conductor.');
  add('phys', 'medium', 'The period of a simple pendulum depends primarily on which quantity?',
    ['The bob’s mass', 'The amplitude for all angles', 'The length of the string', 'The material of the string'], 2,
    'For small angles, T = 2π√(L/g); mass does not affect the period.');
  add('phys', 'medium', 'What is refraction?',
    ['Reflection of light from a mirror', 'Bending of light as it changes medium', 'Absorption of light by a surface', 'Scattering of light by particles'], 1,
    'Refraction occurs because light changes speed when entering a different medium.');
  add('phys', 'medium', 'How much work is done by a force perpendicular to the displacement?',
    ['Maximum work', 'Zero', 'Equal to the force', 'Equal to the displacement'], 1,
    'Work = F·d·cos θ, and cos 90° = 0.');
  add('phys', 'hard', 'What does the Heisenberg uncertainty principle state?',
    ['Energy is always conserved', 'Position and momentum cannot both be known exactly', 'Light travels in straight lines', 'Every action has an equal reaction'], 1,
    'The product of the uncertainties in position and momentum has a lower bound of ħ/2.');
  add('phys', 'hard', 'What is the approximate escape velocity from Earth’s surface?',
    ['1.4 km/s', '7.9 km/s', '11.2 km/s', '42 km/s'], 2,
    'Escape velocity from Earth is about 11.2 km/s.');
  add('phys', 'hard', 'According to special relativity, what happens to a moving clock observed from a stationary frame?',
    ['It runs faster', 'It runs slower', 'It stops entirely', 'It is unaffected'], 1,
    'Time dilation means moving clocks are measured to tick more slowly.');
  add('phys', 'hard', 'What is the Schrödinger equation used for?',
    ['Calculating nuclear decay rates', 'Describing how a quantum state evolves over time', 'Measuring electric resistance', 'Finding the focal length of a lens'], 1,
    'It is the fundamental equation of motion in non-relativistic quantum mechanics.');
  add('phys', 'hard', 'What is the SI unit of magnetic flux?',
    ['Tesla', 'Weber', 'Henry', 'Gauss'], 1,
    'One weber equals one tesla times one square metre.');

  /* ---------------------------------- History ---------------------------------- */
  add('hist', 'easy', 'In which year did World War II end?',
    ['1918', '1939', '1945', '1950'], 2,
    'Japan formally surrendered in September 1945.');
  add('hist', 'easy', 'Who was the first president of the United States?',
    ['Thomas Jefferson', 'George Washington', 'Abraham Lincoln', 'John Adams'], 1,
    'George Washington served as president from 1789 to 1797.');
  add('hist', 'easy', 'In which year did the French Revolution begin?',
    ['1688', '1776', '1789', '1815'], 2,
    'The storming of the Bastille in July 1789 is a conventional starting point.');
  add('hist', 'easy', 'Which empire was ruled by Julius Caesar?',
    ['Greek', 'Roman', 'Ottoman', 'Mongol'], 1,
    'Caesar was a Roman general and dictator in the late Roman Republic.');
  add('hist', 'easy', 'What was the Silk Road primarily used for?',
    ['Military training', 'Trade and cultural exchange', 'Religious pilgrimage only', 'Ocean navigation'], 1,
    'It was a network of trade routes linking East and West.');
  add('hist', 'medium', 'Who was the principal author of the U.S. Declaration of Independence?',
    ['John Adams', 'Thomas Jefferson', 'Benjamin Franklin', 'James Madison'], 1,
    'Jefferson drafted the declaration, which was then revised by the Continental Congress.');
  add('hist', 'medium', 'Which treaty formally ended World War I?',
    ['Treaty of Paris (1783)', 'Treaty of Versailles', 'Treaty of Tordesillas', 'Treaty of Utrecht'], 1,
    'The Treaty of Versailles was signed in 1919.');
  add('hist', 'medium', 'Who led the nonviolent resistance movement for Indian independence?',
    ['Jawaharlal Nehru', 'Muhammad Ali Jinnah', 'Mahatma Gandhi', 'Subhas Chandra Bose'], 2,
    'Gandhi’s philosophy of satyagraha influenced the independence movement.');
  add('hist', 'medium', 'In which year did the Berlin Wall fall?',
    ['1961', '1989', '1991', '1949'], 1,
    'The wall was opened on 9 November 1989.');
  add('hist', 'medium', 'What was the Renaissance?',
    ['A military alliance', 'A European cultural and intellectual revival', 'A type of government', 'A trade agreement'], 1,
    'It was a period of renewed interest in art, science, and classical learning.');
  add('hist', 'hard', 'What was the Marshall Plan?',
    ['A treaty ending WWII', 'A U.S. program to rebuild European economies', 'A Cold War military pact', 'A system of colonial trade'], 1,
    'The European Recovery Program provided aid to war-torn Europe starting in 1948.');
  add('hist', 'hard', 'Who was the first emperor of a unified China?',
    ['Qin Shi Huang', 'Han Wudi', 'Sun Yat-sen', 'Mao Zedong'], 0,
    'Qin Shi Huang unified China in 221 BCE and founded the Qin dynasty.');
  add('hist', 'hard', 'Which treaty created the League of Nations?',
    ['Treaty of Versailles', 'Treaty of Maastricht', 'Treaty of San Francisco', 'Treaty of Brest-Litovsk'], 0,
    'The League of Nations was established as part of the Treaty of Versailles in 1919.');
  add('hist', 'hard', 'What was the main significance of the Magna Carta (1215)?',
    ['It established a permanent parliament', 'It placed limits on the power of the English king', 'It ended the Crusades', 'It created the common law system'], 1,
    'It introduced the principle that the monarch was subject to the law.');
  add('hist', 'hard', 'Who authored The Communist Manifesto?',
    ['Vladimir Lenin only', 'Karl Marx and Friedrich Engels', 'Adam Smith', 'Jean-Jacques Rousseau'], 1,
    'Marx and Engels published the manifesto in 1848.');

  /* --------------------------------- Economics --------------------------------- */
  add('econ', 'easy', 'What is opportunity cost?',
    ['The price of an item', 'The value of the next best alternative given up', 'Total revenue minus total cost', 'The interest rate on a loan'], 1,
    'Every choice has a cost measured in terms of the best forgone alternative.');
  add('econ', 'easy', 'What does GDP measure?',
    ['The money supply of a country', 'The total value of final goods and services produced within a country', 'The unemployment rate', 'Government debt'], 1,
    'Gross domestic product measures domestic production over a period.');
  add('econ', 'easy', 'According to the law of demand, what happens when price rises (other things equal)?',
    ['Quantity demanded rises', 'Quantity demanded falls', 'Demand curve shifts right', 'Supply falls'], 1,
    'Price and quantity demanded move in opposite directions along a demand curve.');
  add('econ', 'easy', 'What is inflation?',
    ['A fall in prices', 'A general rise in prices', 'A rise in unemployment only', 'An increase in exports'], 1,
    'Inflation is a sustained increase in the general price level.');
  add('econ', 'easy', 'Who is often called the father of modern economics?',
    ['John Maynard Keynes', 'Adam Smith', 'Karl Marx', 'Milton Friedman'], 1,
    'Adam Smith’s The Wealth of Nations (1776) laid early foundations of economics.');
  add('econ', 'medium', 'What is price elasticity of demand?',
    ['How much profit a firm makes', 'How responsive quantity demanded is to a price change', 'The ratio of exports to imports', 'The speed of inflation'], 1,
    'Elasticity = percentage change in quantity demanded ÷ percentage change in price.');
  add('econ', 'medium', 'What characterizes a monopoly?',
    ['Many identical sellers', 'One seller with no close substitutes', 'Government ownership only', 'Perfect information among buyers'], 1,
    'A single supplier dominates the market and faces few or no close substitutes.');
  add('econ', 'medium', 'What is the difference between nominal and real GDP?',
    ['Nominal includes only services', 'Real GDP is adjusted for inflation', 'Real GDP excludes investment', 'There is no difference'], 1,
    'Real GDP removes the effect of price changes, allowing comparison across years.');
  add('econ', 'medium', 'What is a key function of a central bank?',
    ['Printing currency for government spending without limits', 'Managing monetary policy and interest rates', 'Setting corporate tax rates', 'Regulating only stock exchanges'], 1,
    'Central banks influence money supply and rates to pursue stability and growth.');
  add('econ', 'medium', 'What is comparative advantage?',
    ['Producing more of everything than others', 'Producing at a lower opportunity cost than others', 'Having the largest factory', 'Being able to sell below cost'], 1,
    'It is the basis for mutually beneficial trade even if one party is less efficient at everything.');
  add('econ', 'hard', 'What relationship does the short-run Phillips curve describe?',
    ['Inflation and unemployment moving inversely', 'Interest rates and savings moving together', 'GDP and exports moving directly', 'Tax rates and revenue always rising'], 0,
    'It suggests a short-run trade-off between inflation and unemployment.');
  add('econ', 'hard', 'Which pair of properties defines a public good?',
    ['Rivalry and excludability', 'Non-rivalry and non-excludability', 'High price and low supply', 'Private ownership and competition'], 1,
    'Public goods can be consumed by many without reducing availability, and people cannot easily be excluded.');
  add('econ', 'hard', 'What does the Laffer curve illustrate?',
    ['The link between money supply and inflation only', 'The relationship between tax rates and tax revenue', 'The trade-off between imports and exports', 'The behavior of bond prices'], 1,
    'It suggests revenue rises with tax rates up to a point, then falls as rates become very high.');
  add('econ', 'hard', 'What is the common technical definition of a recession?',
    ['A stock market drop of 10%', 'Two consecutive quarters of negative GDP growth', 'A rise in inflation above 5%', 'A government budget deficit'], 1,
    'While not the only definition, two consecutive quarters of falling real GDP is widely used.');
  add('econ', 'hard', 'What is quantitative easing?',
    ['Raising interest rates sharply', 'Central bank purchases of assets to increase money supply', 'A tax on imported goods', 'Cutting government wages'], 1,
    'QE is an unconventional monetary policy used when interest rates are near zero.');

  /* --------------------------------- Psychology --------------------------------- */
  add('psych', 'easy', 'Who founded psychoanalysis?',
    ['Ivan Pavlov', 'Sigmund Freud', 'B. F. Skinner', 'Carl Jung'], 1,
    'Freud developed psychoanalysis in the late 19th and early 20th centuries.');
  add('psych', 'easy', 'What does IQ stand for?',
    ['Intelligence quotient', 'Individual quality', 'Intellectual quantity', 'Inner quiet'], 0,
    'IQ is a score derived from standardized tests designed to measure intelligence.');
  add('psych', 'easy', 'Which psychologist is associated with classical conditioning?',
    ['Ivan Pavlov', 'Jean Piaget', 'Abraham Maslow', 'Albert Bandura'], 0,
    'Pavlov’s dog experiments demonstrated learning by association.');
  add('psych', 'easy', 'In Freud’s model, which part of the mind represents primitive instincts?',
    ['The superego', 'The ego', 'The id', 'The conscious'], 2,
    'The id operates on the pleasure principle and is present from birth.');
  add('psych', 'easy', 'Which brain lobe is most involved in visual processing?',
    ['Frontal lobe', 'Parietal lobe', 'Temporal lobe', 'Occipital lobe'], 3,
    'The primary visual cortex is located in the occipital lobe.');
  add('psych', 'medium', 'Which psychologist is associated with operant conditioning?',
    ['B. F. Skinner', 'Sigmund Freud', 'Wolfgang Köhler', 'Leon Festinger'], 0,
    'Skinner studied how behavior is shaped by reinforcement and punishment.');
  add('psych', 'medium', 'What is cognitive dissonance?',
    ['A memory disorder', 'Discomfort caused by conflicting beliefs or actions', 'A type of learning disability', 'Loss of consciousness'], 1,
    'Festinger’s theory says people are motivated to reduce this psychological discomfort.');
  add('psych', 'medium', 'What is the DSM-5 used for?',
    ['Measuring intelligence', 'Classifying and diagnosing mental disorders', 'Testing personality types', 'Scoring achievement tests'], 1,
    'The Diagnostic and Statistical Manual of Mental Disorders is published by the APA.');
  add('psych', 'medium', 'What is the placebo effect?',
    ['A reaction only to surgery', 'Improvement caused by expectation rather than the treatment itself', 'An allergic reaction to medication', 'A measurement error in experiments'], 1,
    'Belief in a treatment can produce real changes in symptoms.');
  add('psych', 'medium', 'What is conformity?',
    ['Changing behavior to match group norms', 'Resisting all social influence', 'A memory distortion', 'A form of classical conditioning'], 0,
    'Conformity involves adjusting attitudes or behaviors to fit a group.');
  add('psych', 'hard', 'Which model describes working memory as having a central executive and slave systems?',
    ['Baddeley’s working memory model', 'Atkinson–Shiffrin model', 'Levels of processing theory', 'Broadbent’s filter model'], 0,
    'Baddeley and Hitch proposed the multi-component working memory model.');
  add('psych', 'hard', 'What is neuroplasticity?',
    ['The brain’s ability to reorganize and form new connections', 'The loss of neurons with age only', 'The rigidity of personality', 'The speed of nerve conduction'], 0,
    'Plasticity allows the brain to adapt in response to learning or injury.');
  add('psych', 'hard', 'What is the bystander effect?',
    ['People help more when a crowd is present', 'People are less likely to help when others are present', 'People panic only in crowds', 'People remember more details in groups'], 1,
    'Diffusion of responsibility reduces helping behavior in the presence of others.');
  add('psych', 'hard', 'What is the difference between sensation and perception?',
    ['They are identical processes', 'Sensation detects stimuli; perception interprets them', 'Sensation is conscious; perception is unconscious', 'Perception occurs only in the eyes'], 1,
    'Sensation is bottom-up detection, while perception organizes and interprets the input.');
  add('psych', 'hard', 'Who coined the term “flow” for optimal experience?',
    ['Mihaly Csikszentmihalyi', 'Martin Seligman', 'Daniel Kahneman', 'Albert Bandura'], 0,
    'Csikszentmihalyi described flow as deep absorption in an activity.');

  /* --------------------------------- Literature --------------------------------- */
  add('lit', 'easy', 'Who wrote Romeo and Juliet?',
    ['Charles Dickens', 'Jane Austen', 'William Shakespeare', 'Christopher Marlowe'], 2,
    'Shakespeare wrote the tragedy in the late 1590s.');
  add('lit', 'easy', 'What is the traditional syllable pattern of a haiku?',
    ['5-7-5', '7-7-7', '10-10-10', '4-6-4'], 0,
    'Classical Japanese haiku follows a 5-7-5 sound-unit pattern.');
  add('lit', 'easy', 'Who wrote Pride and Prejudice?',
    ['Mary Shelley', 'Jane Austen', 'George Eliot', 'Charlotte Brontë'], 1,
    'Austen published the novel in 1813.');
  add('lit', 'easy', 'What is a metaphor?',
    ['A comparison using “like” or “as”', 'A direct comparison without “like” or “as”', 'A repetition of initial consonant sounds', 'A statement that is literally true'], 1,
    'A metaphor describes one thing as if it were another, e.g. “time is a thief.”');
  add('lit', 'easy', 'Who wrote The Great Gatsby?',
    ['F. Scott Fitzgerald', 'Ernest Hemingway', 'John Steinbeck', 'William Faulkner'], 0,
    'Fitzgerald published the novel in 1925.');
  add('lit', 'medium', 'What is an unreliable narrator?',
    ['A narrator who never speaks', 'A narrator whose credibility is compromised', 'A narrator who only describes setting', 'A narrator who writes in verse'], 1,
    'Their account may be biased, mistaken, or deliberately deceptive.');
  add('lit', 'medium', 'Who wrote One Hundred Years of Solitude?',
    ['Jorge Luis Borges', 'Gabriel García Márquez', 'Pablo Neruda', 'Miguel de Cervantes'], 1,
    'García Márquez published the novel in 1967.');
  add('lit', 'medium', 'What is iambic pentameter?',
    ['A rhyme scheme of five lines', 'A meter with five iambs per line', 'A stanza of four lines', 'A type of free verse'], 1,
    'An iamb is an unstressed syllable followed by a stressed one; five make a line.');
  add('lit', 'medium', 'Who wrote the novel 1984?',
    ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'Arthur Koestler'], 1,
    'Orwell published his dystopian novel in 1949.');
  add('lit', 'medium', 'How many lines does a traditional sonnet usually have?',
    ['10', '12', '14', '16'], 2,
    'A sonnet conventionally has 14 lines, often in iambic pentameter.');
  add('lit', 'hard', 'What is stream of consciousness writing?',
    ['A strictly rhymed poetic form', 'A narrative style that mimics the flow of thoughts', 'A play with no dialogue', 'A biography written in the third person'], 1,
    'It presents a character’s inner experiences, often with loose punctuation and structure.');
  add('lit', 'hard', 'Who wrote the novel Beloved?',
    ['Toni Morrison', 'Alice Walker', 'Maya Angelou', 'Zora Neale Hurston'], 0,
    'Morrison published Beloved in 1987 and won the Pulitzer Prize for it.');
  add('lit', 'hard', 'What is magical realism?',
    ['Fantasy set entirely in another world', 'Realistic settings with magical elements treated as ordinary', 'A poem with no imagery', 'A strictly historical account'], 1,
    'Magical elements appear within an otherwise realistic narrative without explanation.');
  add('lit', 'hard', 'Who wrote The Divine Comedy?',
    ['Dante Alighieri', 'Petrarch', 'Boccaccio', 'Virgil'], 0,
    'Dante composed the epic poem in the early 14th century.');
  add('lit', 'hard', 'What is an ode?',
    ['A short comic poem', 'A poem expressing praise or admiration', 'A song sung by a chorus', 'A prose argument'], 1,
    'Odes are often addressed to a person, object, or idea and celebrate it.');

  window.SUBJECTS = [
    { id: 'cs', name: 'Computer Science', icon: '💻' },
    { id: 'math', name: 'Mathematics', icon: '📐' },
    { id: 'bio', name: 'Biology', icon: '🧬' },
    { id: 'phys', name: 'Physics', icon: '⚛️' },
    { id: 'hist', name: 'History', icon: '🏛️' },
    { id: 'econ', name: 'Economics', icon: '📈' },
    { id: 'psych', name: 'Psychology', icon: '🧠' },
    { id: 'lit', name: 'Literature', icon: '📚' },
  ];

  window.QUIZ_BANK = bank;
})();
