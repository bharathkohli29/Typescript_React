import { Project } from 'ts-morph';

const project = new Project({
  tsConfigFilePath: 'tsconfig.json'
});

const sourceFiles = project.getSourceFiles('src/**/*.{ts,tsx}');
console.log(`[ts-morph] Analyzed ${sourceFiles.length} React source files in src/`);

sourceFiles.forEach((sf) => {
  const classes = sf.getClasses();
  if (classes.length > 0) {
    classes.forEach((c) => {
      console.log(`  - Found Class '${c.getName()}' in ${sf.getBaseName()}`);
    });
  }
  const functions = sf.getFunctions();
  if (functions.length > 0) {
    functions.forEach((f) => {
      console.log(`  - Found Function '${f.getName()}' in ${sf.getBaseName()}`);
    });
  }
});
