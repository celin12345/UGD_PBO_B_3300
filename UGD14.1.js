class InfoLog {
  constructor(message) {
    this.level = "INFO";
    this.message = message;
  }
}

class WarningLog {
  constructor(message) {
    this.level = "WARNING";
    this.message = message;
  }
}

class ErrorLog {
  constructor(message) {
    this.level = "ERROR";
    this.message = message;
  }
}

class LogFactory {
  static createLog(level, message) {
    if (!message) {
      throw new Error("Message cannot be empty!");
    }
    const lv = level.toUpperCase();
    if (lv === "INFO") {
      return new InfoLog(message);
    } else if (lv === "WARNING") {
      return new WarningLog(message);
    } else if (lv === "ERROR") {
      return new ErrorLog(message);
    } else {
      throw new Error("Unknown log level!");
    }
  }
}

class AppLogger {
  constructor() {
    if (AppLogger.instance) {
      return AppLogger.instance;
    }
    this.logs = [];
    AppLogger.instance = this;
  }

  add(log) {
    this.logs.push(log);
  }

  print() {
    for (let i = 0; i < this.logs.length; i++) {
      console.log("#" + (i + 1) + " [" + this.logs[i].level + "] " + this.logs[i].message);
    }
  }

  getSummary() {
    const hasil = { INFO: 0, WARNING: 0, ERROR: 0 };
    for (let i = 0; i < this.logs.length; i++) {
      hasil[this.logs[i].level]++;
    }
    return hasil;
  }

  getErrors() {
    const errors = [];
    for (let i = 0; i < this.logs.length; i++) {
      if (this.logs[i].level === "ERROR") {
        errors.push(this.logs[i].message);
      }
    }
    return errors;
  }
}

const l1 = new AppLogger();
const l2 = new AppLogger();
console.log("Logger sama:", l1 === l2);

l1.add(LogFactory.createLog("info", "Server started"));
l2.add(LogFactory.createLog("WARNING", "Memory usage 85%"));
l1.add(LogFactory.createLog("error", "Database timeout"));
l2.add(LogFactory.createLog("info", "Retry connection"));

try {
  LogFactory.createLog("debug", "Test");
} catch (e) {
  console.log("Error:", e.message);
}
try {
  LogFactory.createLog("info", "");
} catch (e) {
  console.log("Error:", e.message);
}

l1.print();
console.log(l2.getSummary());
console.log(l1.getErrors());