var MinStack = function () {
  this.minStack = [];
  this.mainStack = [];
};
/**
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function (value) {
  this.mainStack.push(value);
  if (this.minStack.length === 0) {
    this.minStack.push(value);
  } else if (value < this.minStack[this.minStack.length - 1]) {
    this.minStack.push(value);
  } else {
    this.minStack.push(this.minStack[this.minStack.length - 1]);
  }
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
  this.mainStack.pop();
  this.minStack.pop();
};
/**
 * @return {number}
 */
MinStack.prototype.top = function () {
  return this.mainStack[this.mainStack.length - 1];
};

/**
 * @return {number}
 */

MinStack.prototype.getMin = function () {
  return this.minStack[this.minStack.length - 1];
};

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(value)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */
