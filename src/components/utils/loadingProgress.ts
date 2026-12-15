export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;
  let disposed = false;

  let interval = setInterval(() => {
    if (disposed) {
      clearInterval(interval);
      return;
    }
    if (percent <= 50) {
      const rand = Math.round(Math.random() * 5);
      percent = percent + rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        if (disposed) {
          clearInterval(interval);
          return;
        }
        percent = percent + Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    if (!disposed) {
      setLoading(100);
    }
  }

  function dispose() {
    disposed = true;
    clearInterval(interval);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (disposed) {
          clearInterval(interval);
          resolve(percent);
          return;
        }
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }

  return { loaded, percent, clear, dispose };
};
