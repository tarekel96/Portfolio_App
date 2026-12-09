import type { ProjectGroup } from './types.ts';

export const projectGroups: ProjectGroup[] = [
  {
    id: 'backend-and-full-stack',
    title: 'Backend & full-stack applications',
    projects: [
      {
        title: 'Magazine Subscription App',
        description:
          'A subscription application with separate features for two user types, backed by Flask and a MySQL data model.',
        stack: ['Python', 'Flask', 'MySQL', 'ER Modeling', 'JavaScript', 'React', 'Material UI'],
        repository: 'https://github.com/tarekel96/Flask_MySQL_MagazineApp',
      },
      {
        title: 'Django User Profile',
        description: 'A single-user web app for updating profile details and uploading a profile photo.',
        stack: ['Django 3', 'Python 3', 'SQLite', 'REST API', 'Bootstrap 4', 'CSS', 'HTML'],
        repository: 'https://github.com/tarekel96/Django_Coding_Challenge',
      },
      {
        title: 'Simpsons Memory Game',
        description: 'A React memory game with an Express API that saves scores to MySQL on Amazon RDS.',
        stack: ['React', 'Node.js', 'Express', 'REST API', 'MySQL', 'Amazon RDS', 'React Hooks', 'React Spring', 'SCSS', 'Bootstrap'],
        repository: 'https://github.com/tarekel96/simpsons-game',
      },
      {
        title: 'Screensaver Display',
        description: 'A cross-platform Electron project that uses images from Instagram posts and Reddit as screensaver content.',
        stack: ['Electron', 'React', 'Node.js', 'Instagram API', 'Reddit Search API', 'React Hooks', 'CSS Modules', 'Lazy Loading Images'],
        repository: 'https://github.com/tarekel96/Electron_BackgroundImage_App',
      },
    ],
  },
  {
    id: 'data-engineering',
    title: 'Data engineering',
    projects: [
      {
        title: 'Magazine App ETL and Test Data Generator',
        description: 'A Python tool that generates sample subscribers, transforms the records, and loads them into MySQL.',
        stack: ['Python', 'pandas', 'MySQL', 'ER Modeling'],
        repository: 'https://github.com/tarekel96/Python_SQL_MagazineApp',
      },
      {
        title: 'Scrape-a-zon',
        description: 'A Java desktop app that collects book listings from Books to Scrape, a site designed for scraping practice.',
        stack: ['Java', 'jsoup', 'JavaFX', 'FXML', 'Java Collections'],
        repository: 'https://github.com/tarekel96/Scrape-a-zon',
      },
    ],
  },
  {
    id: 'software-and-web',
    title: 'Software & web development',
    projects: [
      {
        title: 'GTR High Performance',
        description: 'A React website for GTR High Performance with embedded maps and Yelp widgets.',
        stack: ['React', 'Google Maps API', 'React Class Components', 'React Bootstrap', 'CSS', 'Yelp Widgets'],
        repository: 'https://github.com/tarekel96/GTR_Front_End',
        demo: 'https://tarekel96.github.io/GTR_Front_End/',
      },
      {
        title: 'N-Queens Visualizer',
        description: 'An interactive React implementation of the N-Queens problem using backtracking.',
        stack: ['React', 'React Hooks', 'styled-components'],
        repository: 'https://github.com/tarekel96/NQueens_Implementation',
        demo: 'https://n-queens-implementation.netlify.app/',
      },
      {
        title: 'Palindrome Checker',
        description: 'A browser app that checks whether an input is a palindrome, hosted through Amazon S3 static website hosting.',
        stack: ['JavaScript', 'CSS', 'CSS Keyframes', 'HTML'],
        repository: 'https://github.com/tarekel96/palindromeChecker',
        demo: 'http://palindromechecker.s3-website-us-west-1.amazonaws.com/',
      },
      {
        title: 'Synchronized Plus and Minus Buttons',
        description: 'A JavaScript control that keeps increment and decrement buttons in sync with a radial indicator.',
        stack: ['JavaScript', 'RadialIndicator.js', 'CSS', 'HTML'],
        repository: 'https://github.com/tarekel96/PlusAndMinusButtons',
      },
      {
        title: 'C++ Student and Faculty Database',
        description: 'A coursework console app for creating, reading, updating, and deleting student and faculty records.',
        stack: ['C++', 'Custom Data Structures', 'Key–Value Binary Search Tree', 'Stack', 'Linked List', 'OOP', 'Makefile'],
        repository: 'https://github.com/tarekel96/cpsc350-hw5',
      },
      {
        title: 'C++ Delimiter Syntax Checker',
        description: 'A coursework tool that checks delimiters in a source file and reports syntax errors with line numbers.',
        stack: ['C++', 'Sorting Algorithms', 'Merge Sort', 'Quick Sort', 'Bubble Sort', 'Selection Sort', 'Insertion Sort', 'ctime', 'Makefile'],
        repository: 'https://github.com/tarekel96/cpsc350-hw3',
      },
      {
        title: 'C++ Registrar Office Simulation',
        description: 'A coursework simulation that models students waiting in line and being served at registrar windows.',
        stack: ['C++', 'Custom Data Structures', 'Queue', 'Linked List', 'OOP', 'Makefile'],
        repository: 'https://github.com/tarekel96/cpsc350-hw4V2',
      },
      {
        title: 'C++ Game of Life',
        description: 'A coursework implementation of the Game of Life with classical, wraparound, and mirror boundary modes.',
        stack: ['C++', '2D Arrays', 'Dynamic Memory Allocation', 'Console Timing', 'Input Validation'],
        repository: 'https://github.com/tarekel96/cpsc350-hw2',
      },
    ],
  },
  {
    id: 'machine-learning-and-data-science',
    title: 'Machine learning & data science',
    projects: [
      {
        title: 'Explainable Computer Vision',
        description:
          'A public research demonstration that uses HOG features and an SVM to classify images and highlight the regions that drive predictions.',
        stack: ['Python', 'Computer Vision', 'SVM', 'Explainable AI', 'Feature Engineering', 'HOG', 'GridSearchCV', 'scikit-learn'],
        repository: 'https://github.com/tarekel96/Explainable_Computer_Version',
      },
      {
        title: 'Explainable CNNs with Keras',
        description: 'A computer vision experiment using Keras GradientTape to visualize the image regions that influence CNN classifications.',
        stack: ['Python', 'Keras', 'TensorFlow', 'GradientTape', 'CNN', 'Class Activation Maps', 'OpenCV (cv2)', 'Image Interpolation'],
        repository: 'https://github.com/tarekel96/TF_Keras_ImageProcessing',
      },
      {
        title: 'Generative NLP with LSTMs and Markov Chains',
        description: 'An experiment comparing a Markov chain with a Keras LSTM for generating text from a nursery rhyme dataset.',
        stack: ['LSTM', 'Markov Chains', 'Generative Modeling', 'Natural Language Processing'],
        repository: 'https://github.com/tarekel96/MarkovChains_-_LSTMs',
      },
      {
        title: 'Wine Quality Classification',
        description: 'A modeling project that compares gradient boosting, random forests, and decision trees, with hyperparameters tuned by grid search.',
        stack: ['Python', 'scikit-learn', 'Classification', 'GradientBoostingClassifier', 'Random Forest', 'Decision Tree', 'GridSearchCV'],
        repository: 'https://github.com/tarekel96/WineQualityClassification',
      },
      {
        title: 'Statistical Modeling with R',
        description: 'UC Irvine coursework on statistical modeling, including multilevel models, Poisson regression, and principal components.',
        stack: ['R', 'LDA', 'Multilevel Modeling', 'Poisson Regression', 'Nonlinear Models', 'Principal Components', 'Linear Regression'],
        repository: 'https://github.com/tarekel96/R_Statistical_Modeling',
      },
      {
        title: 'Machine Learning Fundamentals',
        description: 'UC Irvine coursework exploring the implementation and use of core machine learning models and algorithms.',
        stack: ['Python', 'K-Nearest Neighbors', 'Linear Regression', 'PyTorch', 'Logistic Regression', 'Decision Trees', 'PCA', 'CNN', 'Clustering'],
        repository: 'https://github.com/tarekel96/UCI_ML_Projects',
      },
      {
        title: 'Reaction Time Regression',
        description: 'A linear regression exercise that predicts reaction times and checks model performance and assumptions.',
        stack: ['Linear Regression', 'scikit-learn', 'pandas', 'Train/Test Split', 'K-Fold', 'Mean Squared Error', 'Accuracy Score', 'R²', 'Heteroskedasticity', 'Linearity'],
        repository: 'https://github.com/tarekel96/DataScience_Portfolio/tree/main/01-RegressionModels',
      },
      {
        title: 'Clustering Model Comparison',
        description: 'A coursework comparison of clustering approaches using performance measures and sensitivity to model settings.',
        stack: ['K-Means', 'Gaussian Mixture Models (EM)', 'DBSCAN', 'Hierarchical Clustering', 'scikit-learn', 'pandas', 'Silhouette Scores', 'Nearest Neighbors', 'Elbow Method (Epsilon)', 'Noise', 'Hyperparameters'],
        repository: 'https://github.com/tarekel96/DataScience_Portfolio/tree/main/02-ClusteringModels',
      },
      {
        title: 'Principal Component Analysis and Regression',
        description: 'A test of how principal component analysis affects the results of a linear regression model.',
        stack: ['Linear Regression', 'PCA', 'Mean Squared Error', 'R²', 'Accuracy Score', 'scikit-learn', 'pandas', 'Train/Test Split'],
        repository: 'https://github.com/tarekel96/DataScience_Portfolio/tree/main/03-PrincipleComponentAnalysisModel',
      },
      {
        title: 'Movie Dataset Analysis',
        description: 'A team coursework project applying supervised and unsupervised models to questions about a public movie dataset.',
        stack: ['Supervised ML', 'Unsupervised ML', 'PCA', 'Regression', 'Clustering', 'Performance Metrics', 'scikit-learn', 'pandas'],
        repository: 'https://github.com/tarekel96/DataScience_Portfolio/tree/main/04-FinalProject(Team)',
      },
    ],
  },
];
