export type Difficulty = "beginner" | "intermediate" | "advance" | "expert";

export type SeriesTopic = {
  name: string;
  concept: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
};

export type TopicSeries = {
  id: string;
  name: string;
  short: string;
  description: string;
  topics: SeriesTopic[];
};

export const difficulties: { id: Difficulty; name: string; description: string }[] = [
  { id: "beginner", name: "Beginner", description: "Core concepts and syntax" },
  { id: "intermediate", name: "Intermediate", description: "Practical application and debugging" },
  { id: "advance", name: "Advance", description: "Integrated, production-style questions" },
  { id: "expert", name: "Expert", description: "Edge cases, performance and design" },
];

export const topicSeries: TopicSeries[] = [
  {
    id: "python",
    name: "Python",
    short: "PY",
    description: "From syntax fundamentals to advanced Python design.",
    topics: [
      ["Basics and syntax", "Python statements and indentation", "Indentation defines code blocks", ["Curly braces define blocks", "Semicolons define blocks", "Comments define blocks"], "Python uses indentation to group statements in suites."],
      ["Variables", "A variable in Python", "Names a reference to an object", ["Copies every object immediately", "Is always a compiled constant", "Can contain only numbers"], "Variables are names bound to objects."],
      ["Data types", "Immutable built-in data types", "tuple", ["list", "dict", "set"], "Tuple values cannot be changed in place."],
      ["Strings", "Repeating a string", "Use the * operator", ["Use ++", "Use repeat()", "Use string.join()"], "Python repeats strings with *."],
      ["Lists", "Adding one item to a list", "append()", ["add()", "push()", "insertEnd()"], "append() adds one item to the end of a list."],
      ["Tuples", "Accessing an item by position in a tuple", "Use tuple[index]", ["Use tuple.index=value", "Use tuple.at(index)", "Use tuple.position(index)"], "Tuples support integer indexing."],
      ["Dictionaries", "A missing key-safe lookup", "dict.get(key)", ["dict[key]", "dict.lookup(key)", "dict.fetch(key)"], "get() returns a default instead of raising KeyError."],
      ["Sets", "Unique collection of hashable values", "set", ["list", "tuple", "dict"], "A set stores unique elements."],
      ["Conditionals", "Running a branch when a condition is false", "else", ["elif-end", "except", "otherwise"], "else defines the fallback branch."],
      ["Loops", "Repeating over a sequence", "for loop", ["switch loop", "repeat block", "while-only"], "A for loop iterates over items in an iterable."],
      ["Functions", "Defining a reusable function", "def", ["function", "define", "func"], "Python uses def to create functions."],
      ["Arguments", "An optional function argument", "A parameter with a default value", ["A parameter without a name", "A global variable", "A keyword-only return"], "Default parameters use syntax such as name=value."],
      ["Comprehensions", "Creating a filtered list in one expression", "A list comprehension", ["A lambda loop", "A generator block", "An iterator reset"], "List comprehensions combine selection and iteration."],
      ["Classes", "Defining an object blueprint", "class", ["object()", "struct", "type ="], "class declares a Python class."],
      ["Exception handling", "Handling a runtime error", "try and except", ["if and else", "catch and throw", "assert and fail"], "try/except handles exceptions."],
      ["File handling", "A context manager for safe file closing", "with open(...) as file", ["open(...).close()", "read(...)", "file.lock()"], "The with statement closes the file after the block."],
      ["Modules and imports", "Loading a module", "import module", ["load module", "include module", "require module"], "import makes a module available."],
      ["Generators", "Producing values lazily", "A generator", ["A list", "A tuple", "A dictionary"], "Generators yield values on demand."],
      ["Decorators", "Wrapping a function with another function", "A decorator", ["A generator", "A metaclass", "A context"], "Decorators transform or extend callable behavior."],
      ["Virtual environments", "Isolating project dependencies", "A virtual environment", ["A Git branch", "A Python cache", "A system alias"], "Virtual environments keep dependencies isolated."],
    ].map(([name, concept, correct, distractors, explanation]) => ({
      name: name as string,
      concept: concept as string,
      correct: correct as string,
      distractors: distractors as [string, string, string],
      explanation: explanation as string,
    })),
  },
  {
    id: "pandas",
    name: "Pandas",
    short: "PD",
    description: "DataFrames, cleaning, joins, reshaping and time series.",
    topics: [
      ["Series", "One-dimensional labeled Pandas data", "Series", ["DataFrame", "Index", "NumPy scalar"], "A Series is a one-dimensional labeled array."],
      ["DataFrames", "Two-dimensional labeled tabular data", "DataFrame", ["Series", "Panel", "ndarray only"], "A DataFrame stores labeled rows and named columns."],
      ["Reading data", "Reading a CSV file", "pd.read_csv()", ["pd.load_csv()", "pd.open_csv()", "pd.csv()"], "read_csv loads comma-separated data into a DataFrame."],
      ["Inspecting data", "Viewing the first rows", "head()", ["tail() only", "shape()", "describe_rows()"], "head() previews the beginning of a DataFrame."],
      ["Selection", "Selecting a column by name", "df['column']", ["df.column()", "df.select(column)", "df.get_column[]"], "Bracket notation selects a named column."],
      ["Boolean filtering", "Filtering rows by a condition", "df[df['status'] == 'active']", ["df.where_status()", "df.filter['status']", "df['status' == 'active']"], "Boolean indexing keeps rows where the mask is True."],
      ["Missing values", "Creating a mask of missing values", "isna()", ["fillna()", "dropna()", "notna()"], "isna() identifies missing entries."],
      ["Cleaning", "Replacing missing values", "fillna()", ["isna()", "dropna() only", "astype()"], "fillna() supplies replacement values for missing entries."],
      ["Grouping", "Aggregating revenue by region", "groupby('region')['revenue'].sum()", ["group('region')", "aggregate_region()", "pivot('revenue')"], "groupby separates groups and sum aggregates each group."],
      ["Joining", "Joining on shared keys", "merge()", ["concat()", "join_index()", "append()"], "merge joins DataFrames using one or more keys."],
      ["Concatenation", "Stacking DataFrames vertically", "pd.concat([df1, df2], axis=0)", ["df1.merge(df2)", "df1.join(df2)", "pd.stack(df1, df2)"], "axis=0 concatenates rows vertically."],
      ["Reshaping", "Long to wide data reshaping", "pivot()", ["groupby()", "isna()", "duplicated()"], "pivot reshapes row values into columns."],
      ["Duplicates", "Finding duplicate rows", "duplicated()", ["isna()", "unique()", "dropna()"], "duplicated() marks repeated row patterns."],
      ["Indexing", "Selecting rows by integer position", "iloc", ["loc", "at_label", "query_pos"], "iloc uses integer positions."],
      ["Label indexing", "Selecting rows and columns by labels", "loc", ["iloc", "iat", "pos"], "loc uses index and column labels."],
      ["Data types", "Converting a column to numeric type", "pd.to_numeric()", ["pd.astype_text()", "pd.number()", "pd.convert_type()"], "to_numeric converts compatible values to numeric types."],
      ["Apply", "Applying a function to each Series value", "apply()", ["map_index()", "reduce()", "where()"], "apply executes a function across values or axis labels."],
      ["Sorting", "Sorting by a column", "sort_values()", ["sort_index_values()", "order()", "rank_values()"], "sort_values orders a DataFrame by column values."],
      ["Time series", "Converting text to datetime", "pd.to_datetime()", ["pd.to_time()", "pd.date()", "pd.parse_date()"], "to_datetime converts values to datetime types."],
      ["Methods", "Viewing column data types", "dtypes", ["types", "datatype()", "schema_only"], "dtypes reports each column's data type."],
    ].map(([name, concept, correct, distractors, explanation]) => ({
      name: name as string,
      concept: concept as string,
      correct: correct as string,
      distractors: distractors as [string, string, string],
      explanation: explanation as string,
    })),
  },
  {
    id: "numpy",
    name: "NumPy",
    short: "NP",
    description: "Arrays, broadcasting, indexing and vectorized computation.",
    topics: [
      ["Array creation", "Creating a NumPy array", "np.array()", ["np.list()", "np.table()", "np.series()"], "np.array creates an ndarray from array-like data."],
      ["Shape", "The dimensions and length of each axis", "shape", ["size only", "dtype", "ndimensions"], "shape is a tuple describing axis lengths."],
      ["Dimensions", "The number of array axes", "ndim", ["size", "shape", "length"], "ndim returns the number of dimensions."],
      ["Size", "The total number of elements", "size", ["shape", "ndim", "itemcount()"], "size counts every element in the array."],
      ["Data types", "The element type of an array", "dtype", ["shape", "size", "ndim"], "dtype describes the array's element type."],
      ["Zeros", "Creating an array filled with zeros", "np.zeros()", ["np.empty()", "np.ones_zero()", "np.full_zero()"], "np.zeros creates a numeric array initialized to zero."],
      ["Random", "Creating reproducible random values", "Set a seed with np.random.seed()", ["Set shape after array()", "Use random=True", "Call np.repeat_random()"], "A seed initializes the random number generator."],
      ["Indexing", "Selecting one element by indices", "arr[row, column]", ["arr(row, column)", "arr.get(row, column)", "arr.index(row; column)"], "Arrays use comma-separated indices."],
      ["Slicing", "Selecting a range along an axis", "arr[start:stop]", ["arr[start-stop]", "arr.slice(start, stop)", "arr.range(start, stop)"], "Python slice syntax selects ranges."],
      ["Boolean indexing", "Selecting elements where a condition is true", "arr[arr > 0]", ["arr.filter(>0)", "arr.where[>0]", "arr.select > 0"], "A Boolean mask selects matching elements."],
      ["Broadcasting", "Automatic dimension compatibility", "NumPy broadcasting", ["Array copying", "Pandas merging", "Python casting"], "Broadcasting expands compatible dimensions automatically."],
      ["Vectorization", "Applying operations without Python loops", "Vectorized ufunc operations", ["Repeated append()", "Nested loops", "List conversion"], "NumPy ufuncs operate element-wise without explicit loops."],
      ["Reshaping", "Changing dimensions without changing data", "reshape()", ["resize_data()", "shape_set()", "transpose_only"], "reshape defines new compatible dimensions."],
      ["Concatenation", "Joining arrays along an axis", "np.concatenate()", ["np.append_axis()", "np.join()", "np.stack_only"], "concatenate joins arrays along a specified existing axis."],
      ["Stacking", "Creating a new axis while combining arrays", "np.stack()", ["np.concatenate()", "np.reshape()", "np.merge()"], "stack adds a new dimension during combination."],
      ["Aggregations", "Calculating a column-wise mean", "np.mean(arr, axis=0)", ["np.mean(arr)", "np.mean(arr, axis=1)", "np.mean(columns=0)"], "axis=0 aggregates down rows for each column."],
      ["Linear algebra", "Calculating a matrix product", "np.dot() or @", ["np.multiply()", "* always", "np.sum()"], "dot or @ performs matrix multiplication."],
      ["NaN handling", "Mean ignoring missing numerical values", "np.nanmean()", ["np.mean()", "np.sum()", "np.isnan()"], "nanmean ignores NaN values."],
      ["Copying", "Creating an independent array copy", "copy()", ["view()", "slice_ref()", "share()"], "copy duplicates the underlying data."],
      ["Performance", "Preventing slow element-wise Python loops", "Use vectorized NumPy operations", ["Use repeated Python loops", "Convert to nested lists", "Disable dtype"], "Vectorized operations run in optimized native code."],
    ].map(([name, concept, correct, distractors, explanation]) => ({
      name: name as string,
      concept: concept as string,
      correct: correct as string,
      distractors: distractors as [string, string, string],
      explanation: explanation as string,
    })),
  },
  {
    id: "statistics",
    name: "Statistics",
    short: "ST",
    description: "Descriptive statistics, probability, inference and regression.",
    topics: [
      ["Mean", "The arithmetic average", "Sum divided by count", ["Middle sorted value", "Most frequent value", "Largest minus smallest"], "The mean is sum divided by the number of values."],
      ["Median", "The middle of sorted values", "Median", ["Mean", "Mode", "Range"], "The median is the central ordered value."],
      ["Mode", "The most frequent value", "Mode", ["Mean", "Median", "Variance"], "The mode has the greatest frequency."],
      ["Range", "The simplest spread measure", "Maximum minus minimum", ["Standard deviation", "Variance", "Median"], "Range is the largest value minus the smallest value."],
      ["Variance", "Average squared deviation from the mean", "Variance", ["Median", "Correlation", "Probability"], "Variance summarizes squared deviations from the mean."],
      ["Standard deviation", "Spread in original units", "Square root of variance", ["Square of variance", "Mean absolute error", "Median"], "Standard deviation is the square root of variance."],
      ["Probability", "A probability must be within", "0 to 1", ["-1 to 1", "1 to 100", "0 to infinity"], "Probabilities range from zero to one."],
      ["Complement", "The probability that event A does not occur", "1 - P(A)", ["P(A) - 1", "P(A) squared", "0"], "Complement rule: P(not A) = 1 - P(A)."],
      ["Conditional probability", "Probability of A given B", "P(A and B) / P(B)", ["P(A) * P(B)", "P(A) + P(B)", "P(B) / P(A and B)"], "The conditional probability formula divides the joint probability by P(B)."],
      ["Normal distribution", "A symmetric bell-shaped distribution", "Normal distribution", ["Poisson distribution", "Uniform discrete distribution", "Bernoulli distribution"], "The normal distribution is symmetric and bell-shaped."],
      ["Sampling", "Selecting a representative subset", "Random sampling", ["Census only", "Convenience selection", "Complete enumeration"], "Random sampling gives population units a known selection chance."],
      ["Confidence interval", "A range for an unknown parameter", "Confidence interval", ["P-value", "Test statistic", "Effect label"], "Confidence intervals estimate parameter ranges from sample data."],
      ["Hypothesis testing", "A formal claim comparison", "Null and alternative hypotheses", ["Two medians", "A correlation matrix", "A confidence interval only"], "Tests compare a null hypothesis with an alternative."],
      ["P-values", "Evidence under the null hypothesis", "P-value", ["Effect size", "Sample size", "Alpha itself"], "A p-value is the probability of data this extreme under the null."],
      ["Type I error", "Rejecting a true null hypothesis", "Type I error", ["Type II error", "Power", "Bias"], "A false positive is a Type I error."],
      ["Type II error", "Failing to reject a false null", "Type II error", ["Type I error", "Significance", "Overfitting"], "A false negative is a Type II error."],
      ["Correlation", "A linear association strength", "Correlation coefficient", ["Covariance units", "R-squared only", "Mean difference"], "Correlation is standardized and usually ranges from -1 to 1."],
      ["Regression", "Predicting a numeric target", "Linear regression", ["Logistic regression", "Clustering", "Decision threshold"], "Linear regression estimates numeric relationships."],
      ["Residual", "Observed minus predicted value", "Residual", ["Intercept", "Slope", "R-squared"], "A residual is the observed value minus the fitted value."],
      ["A/B testing", "Estimating the effect of a randomized change", "Controlled experiment", ["Observation only", "Correlation chart", "Sample mean"], "Randomized control provides a comparison for causal estimation."],
    ].map(([name, concept, correct, distractors, explanation]) => ({
      name: name as string,
      concept: concept as string,
      correct: correct as string,
      distractors: distractors as [string, string, string],
      explanation: explanation as string,
    })),
  },
];

const questionFrames = [
  "Which option is the best answer: {concept}?",
  "A learner asks, \"What is {concept}?\" Which answer is correct?",
  "In a practical coding task, identify the correct meaning of: {concept}.",
  "Choose the standard, reliable answer for {concept}.",
  "Which statement or expression correctly handles {concept}?",
  "For the topic \"{topic}\", which choice matches {concept}?",
  "Select the correct definition for {concept}.",
  "Which option should an analyst use for {concept}?",
  "In an interview, which answer describes {concept}?",
  "Complete this concept correctly: {concept}.",
  "Which choice correctly demonstrates {concept}?",
  "Identify the correct solution to the question about {concept}.",
  "A debugging exercise involves {concept}. What is correct?",
  "Which option is expected in a professional implementation of {concept}?",
  "For a worked example, choose the result for {concept}.",
  "Which answer avoids the most common mistake about {concept}?",
  "Apply the core rule of {topic}: which choice matches {concept}?",
  "Which option is technically precise for {concept}?",
  "Choose the best-practice answer for {concept}.",
  "In an assessment about {topic}, identify the correct answer for {concept}.",
];

const levelLabels: Record<Difficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advance: "Advance",
  expert: "Expert",
};

export function getTopicSeries(id: string) {
  return topicSeries.find((series) => series.id === id);
}

export function getTopicSeriesQuestions(
  seriesId: string,
  topicName: string,
  difficulty: Difficulty,
) {
  const series = getTopicSeries(seriesId);
  const topic = series?.topics.find((item) => item.name === topicName);
  if (!series || !topic) return [];

  return questionFrames.map((frame, index) => {
    const questionText = frame
      .replace("{concept}", topic.concept)
      .replaceAll("{topic}", topic.name);
    const answerOffset = (index + difficulties.findIndex((item) => item.id === difficulty)) % 4;
    const options = [...topic.distractors];
    options.splice(answerOffset, 0, topic.correct);

    return {
      id: Number(`${series.topics.findIndex((item) => item.name === topicName) + 1}${String(index + 1).padStart(2, "0")}${difficulties.findIndex((item) => item.id === difficulty) + 1}`),
      topic: `${topic.name} · ${levelLabels[difficulty]}`,
      question: `${levelLabels[difficulty]}: ${questionText}`,
      options,
      answer: answerOffset,
      explanation: `${topic.explanation} This item is from the ${difficulty} level.`,
      subject: `${series.name} · ${topic.name}`,
    };
  });
}
