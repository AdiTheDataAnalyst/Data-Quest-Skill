export type Question={id:number;topic:string;question:string;options:string[];answer:number;explanation:string;subject?:string};
export type Subject={id:string;name:string;short:string;description:string;questions:Question[]};
export const subjects:Subject[]=[
{id:"sql",name:"SQL",short:"SQL",description:"Queries, joins, subqueries and window functions.",questions:[
{id:1,topic:"SQL Basics",question:"Which SQL command retrieves data from a table?",options:["GET","SELECT","OPEN","FETCH ALL"],answer:1,explanation:"SELECT retrieves rows and columns from one or more tables."},
{id:2,topic:"Filtering",question:"Which clause filters rows before grouping?",options:["HAVING","ORDER BY","WHERE","GROUP BY"],answer:2,explanation:"WHERE filters individual rows before GROUP BY."},
{id:3,topic:"Joins",question:"Which join returns only matching rows from both tables?",options:["LEFT JOIN","INNER JOIN","FULL OUTER JOIN","CROSS JOIN"],answer:1,explanation:"INNER JOIN returns rows where the join condition matches in both tables."},
{id:4,topic:"Aggregation",question:"Which clause filters grouped results?",options:["WHERE","HAVING","DISTINCT","LIMIT"],answer:1,explanation:"HAVING filters groups after aggregation."},
{id:5,topic:"Window Functions",question:"Which function assigns a unique sequential number to rows?",options:["RANK()","DENSE_RANK()","ROW_NUMBER()","COUNT()"],answer:2,explanation:"ROW_NUMBER() assigns a distinct sequential number to each row in its window."},
{id:6,topic:"NULL Values",question:"Which condition correctly finds rows with a missing value in SQL?",options:["column = NULL","column IS NULL","column == NULL","column HAS NULL"],answer:1,explanation:"SQL uses IS NULL to test whether a value is missing."},
{id:7,topic:"Aggregation",question:"Which aggregate function counts non-NULL values in a column?",options:["COUNT(column)","SUM(column)","AVG(column)","ROWS(column)"],answer:0,explanation:"COUNT(column) counts rows where that column is not NULL."}]},
{id:"python",name:"Python",short:"PY",description:"Core Python, functions, Pandas and NumPy.",questions:[
{id:1,topic:"Data Types",question:"Which Python data type is immutable?",options:["List","Dictionary","Set","Tuple"],answer:3,explanation:"Tuples are immutable sequences."},
{id:2,topic:"Lists",question:"Which method adds one item to the end of a list?",options:["add()","append()","insertEnd()","push()"],answer:1,explanation:"append() adds an item to the end of a list."},
{id:3,topic:"Functions",question:"Which keyword defines a function in Python?",options:["function","define","def","fun"],answer:2,explanation:"Python functions are declared using def."},
{id:4,topic:"Pandas",question:"Which Pandas function reads a CSV file?",options:["read_table()","read_csv()","open_csv()","load_csv()"],answer:1,explanation:"pandas.read_csv() loads CSV data into a DataFrame."},
{id:5,topic:"NumPy",question:"Which NumPy attribute returns an array's dimensions?",options:["size","length","shape","ndimensions"],answer:2,explanation:"The shape attribute returns the size along each dimension."},
{id:6,topic:"Dictionaries",question:"Which method returns a dictionary value without raising an error for a missing key?",options:["fetch()","get()","value()","lookup()"],answer:1,explanation:"dict.get() returns None or a supplied default when the key is absent."},
{id:7,topic:"Pandas",question:"Which Pandas method returns the first five rows by default?",options:["head()","first()","top()","preview()"],answer:0,explanation:"DataFrame.head() returns the first five rows unless a different count is supplied."}]},
{id:"excel",name:"Microsoft Excel",short:"XL",description:"Formulas, lookups, PivotTables and data cleaning.",questions:[
{id:1,topic:"Formulas",question:"Which function counts cells meeting one condition?",options:["COUNT","COUNTA","COUNTIF","SUMIF"],answer:2,explanation:"COUNTIF counts cells that satisfy a criterion."},
{id:2,topic:"Lookups",question:"Which function can look left or right in a lookup table?",options:["VLOOKUP","HLOOKUP","XLOOKUP","COUNTIF"],answer:2,explanation:"XLOOKUP can return values from either side of the lookup array."},
{id:3,topic:"PivotTables",question:"What is the primary purpose of a PivotTable?",options:["Write macros","Summarize and analyze data","Create passwords","Format code"],answer:1,explanation:"PivotTables summarize, group and analyze datasets."},
{id:4,topic:"Text",question:"Which function removes extra spaces from text?",options:["CLEAN","TRIM","SUBSTITUTE","PROPER"],answer:1,explanation:"TRIM removes leading, trailing and repeated spaces."},
{id:5,topic:"Logic",question:"Which function returns one value for TRUE and another for FALSE?",options:["IF","AND","OR","MATCH"],answer:0,explanation:"IF evaluates a logical test and returns one of two results."},
{id:6,topic:"Formulas",question:"Which reference stays fixed when a formula is copied?",options:["Relative reference","Absolute reference","Text reference","External reference"],answer:1,explanation:"An absolute reference, such as $A$1, stays fixed when copied."}]},
{id:"powerbi",name:"Power BI",short:"BI",description:"Power Query, DAX, relationships and dashboards.",questions:[
{id:1,topic:"Power Query",question:"Which language is used by Power Query?",options:["DAX","M","SQL","Python"],answer:1,explanation:"Power Query uses the M formula language."},
{id:2,topic:"DAX",question:"Which DAX function modifies filter context?",options:["SUM","CALCULATE","COUNTROWS","RELATED"],answer:1,explanation:"CALCULATE evaluates an expression in a modified filter context."},
{id:3,topic:"Modelling",question:"In a star schema, a fact table connects mainly to:",options:["Staging tables","Dimension tables","Only other fact tables","Unrelated tables"],answer:1,explanation:"Fact tables connect to dimension tables through keys."},
{id:4,topic:"Measures",question:"DAX measures are evaluated dynamically based on:",options:["Font size","Filter context","Column names only","File type"],answer:1,explanation:"Measures respond to the current filter context."},
{id:5,topic:"Visuals",question:"Which chart is well suited to show a trend over time?",options:["Line chart","Donut chart","Card","Treemap"],answer:0,explanation:"Line charts show trends over a continuous time axis."},
{id:6,topic:"DAX",question:"Which DAX function returns a value from a related table?",options:["RELATED","FORMAT","ALL","SUMX"],answer:0,explanation:"RELATED retrieves a value from the one-side of a relationship."}]},
{id:"statistics",name:"Statistics",short:"ST",description:"Descriptive statistics, probability and hypothesis testing.",questions:[
{id:1,topic:"Central Tendency",question:"Which measure is generally least affected by extreme outliers?",options:["Mean","Median","Range","Variance"],answer:1,explanation:"The median is more robust to extreme values than the mean."},
{id:2,topic:"Dispersion",question:"What does standard deviation measure?",options:["Central value","Spread around the mean","Most frequent value","Sample size"],answer:1,explanation:"Standard deviation measures dispersion around the mean."},
{id:3,topic:"Probability",question:"A probability value must lie between:",options:["-1 and 1","0 and 100","0 and 1","1 and 10"],answer:2,explanation:"Probability ranges from 0 to 1."},
{id:4,topic:"Hypothesis Testing",question:"If the p-value is below the significance level, the usual decision is to:",options:["Accept the null as true","Reject the null hypothesis","Ignore the result","Change the sample"],answer:1,explanation:"A p-value below alpha is evidence against the null hypothesis."},
{id:5,topic:"Correlation",question:"What does a correlation coefficient of -1 indicate?",options:["No relationship","Perfect positive relationship","Perfect negative linear relationship","Causation"],answer:2,explanation:"-1 indicates a perfect negative linear association."},
{id:6,topic:"Central Tendency",question:"Which measure is the most frequently occurring value?",options:["Mean","Median","Mode","Range"],answer:2,explanation:"The mode is the value that occurs most frequently."}]},
{id:"tableau",name:"Tableau",short:"TB",description:"Visual analytics, dashboards and calculated fields.",questions:[
{id:1,topic:"Dashboards",question:"Which Tableau feature combines multiple worksheets?",options:["Story point","Dashboard","Data source filter","Parameter"],answer:1,explanation:"A dashboard combines multiple worksheets in one view."},
{id:2,topic:"Calculations",question:"Which calculation is computed for each underlying record?",options:["Row-level calculation","Table calculation","Dashboard action","Filter action"],answer:0,explanation:"Row-level calculations are computed for each row."},
{id:3,topic:"Charts",question:"Which chart is commonly used to compare categories?",options:["Bar chart","Network graph","Gantt chart","Map only"],answer:0,explanation:"Bar charts are effective for comparing discrete categories."},
{id:4,topic:"Filters",question:"Which filter is applied early in Tableau's order of operations?",options:["Table calculation filter","Extract filter","Measure filter","Tooltip filter"],answer:1,explanation:"Extract filters are applied early in the query process."},
{id:5,topic:"Connections",question:"A live connection generally does what?",options:["Creates a static PDF","Queries the underlying source","Deletes source data","Works only offline"],answer:1,explanation:"A live connection queries the underlying data source."},
{id:6,topic:"Data Roles",question:"Which Tableau data role is typically used to create geographic maps?",options:["Geographic role","Measure role","Parameter role","Dashboard role"],answer:0,explanation:"Geographic roles identify location fields so Tableau can map them."}]},
{id:"analytics",name:"Data Analytics",short:"DA",description:"EDA, data cleaning, analysis and storytelling.",questions:[
{id:1,topic:"EDA",question:"What is the main purpose of Exploratory Data Analysis?",options:["Deploy a website","Understand patterns, distributions and data quality","Encrypt a database","Train only deep learning models"],answer:1,explanation:"EDA helps understand structure, distributions, relationships and data quality."},
{id:2,topic:"Data Cleaning",question:"What is a useful first step when investigating missing values?",options:["Delete every column","Measure missingness by column and row","Replace all with zero","Ignore them"],answer:1,explanation:"Quantifying missingness helps choose an appropriate treatment."},
{id:3,topic:"Visualization",question:"Which chart is useful for examining one numeric variable's distribution?",options:["Histogram","Pie chart","Network graph","Gantt chart"],answer:0,explanation:"A histogram groups numeric values into bins."},
{id:4,topic:"Data Quality",question:"What is a duplicate record?",options:["A row repeated in the dataset","A missing column","A chart title","A calculated measure"],answer:0,explanation:"Duplicate records repeat the same entity or event."},
{id:5,topic:"Business Analysis",question:"A useful analytical recommendation should connect to:",options:["Chart colors","A business question or decision","Number of packages","A random metric"],answer:1,explanation:"Analysis should answer a business question and support a decision."},
{id:6,topic:"Data Cleaning",question:"What is a common way to standardize inconsistent category labels?",options:["Normalize spelling and casing","Delete every row","Change numeric values to text","Sort the table"],answer:0,explanation:"Consistent spelling and casing allow categories to be grouped correctly."}]},
{id:"ml",name:"Machine Learning",short:"ML",description:"Regression, classification, clustering and evaluation.",questions:[
{id:1,topic:"Regression",question:"Predicting a house price is an example of:",options:["Classification","Regression","Clustering","Association rules"],answer:1,explanation:"House price is a continuous numeric target."},
{id:2,topic:"Classification",question:"Which metric matters when missing positive cases is costly?",options:["Recall","R-squared","MAE","MSE"],answer:0,explanation:"Recall measures the proportion of actual positives correctly identified."},
{id:3,topic:"Overfitting",question:"What is a common sign of overfitting?",options:["Weak train and strong test scores","Strong train and much weaker test scores","No model parameters","Same prediction for every row"],answer:1,explanation:"An overfit model learns patterns that do not generalize."},
{id:4,topic:"Clustering",question:"K-Means is primarily used for:",options:["Regression","Clustering","Translation","Database joins"],answer:1,explanation:"K-Means partitions observations into a chosen number of clusters."},
{id:5,topic:"Evaluation",question:"Which metric is commonly used for regression error magnitude?",options:["Accuracy","F1-score","Mean Absolute Error","Recall"],answer:2,explanation:"MAE is the average absolute difference between actual and predicted values."},
{id:6,topic:"Model Evaluation",question:"Why should data be split into training and test sets?",options:["To evaluate generalization on unseen data","To increase the number of features","To guarantee perfect accuracy","To remove the target variable"],answer:0,explanation:"A held-out test set estimates how well a model generalizes to unseen examples."}]}
];

export const mixedQuestions:Question[]=[];
for(let questionIndex=0;questionIndex<Math.max(...subjects.map(subject=>subject.questions.length));questionIndex++){
  for(const subject of subjects){
    const question=subject.questions[questionIndex];
    if(question){
      mixedQuestions.push({...question,id:mixedQuestions.length+1,subject:subject.name});
    }
  }
}