function cachingDecoratorNew(func) {
  const cache = [];

  return function (...args) {
    const keys = args.map((argument) => {
      const type = typeof argument;
      const isReference = argument !== null && (type === 'object' || type === 'function');
      return isReference ? [type] : [type, String(argument)];
    });
    const hash = md5(JSON.stringify(keys));
    const cached = cache.find((item) => (
      item.hash === hash &&
      item.args.length === args.length &&
      args.every((argument, index) => Object.is(argument, item.args[index]))
    ));

    if (cached) {
      return 'Из кеша: ' + cached.value;
    }

    const value = func.apply(this, args);
    cache.push({
      hash,
      args,
      value
    });
    if (cache.length > 5) {
      cache.shift();
    }

    return 'Вычисляем: ' + value;
  };
}

function debounceDecoratorNew(func, delay) {
  let timeoutId;

  function wrapper(...args) {
    wrapper.allCount += 1;

    if (wrapper.allCount === 1) {
      wrapper.count += 1;
      return func.apply(this, args);
    }

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      timeoutId = undefined;
      wrapper.count += 1;
      func.apply(this, args);
    }, delay);
  }

  wrapper.count = 0;
  wrapper.allCount = 0;
  return wrapper;
}
