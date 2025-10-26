const parseArgs = () => {
  const args = process.argv;

  const result = args.slice(2).reduce((acc, curr, idx, array) => {
    if (idx % 2 === 0) {
      const propName = curr.replace(/^--/, '');
      const propValue = array[idx + 1];
      acc.push(`${propName} is ${propValue}`);
    }
    return acc;
  }, []);

  console.log(result.join(', '));
};

parseArgs();
