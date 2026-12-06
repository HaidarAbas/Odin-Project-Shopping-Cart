export default class PseudoRandomGenerator {
  #queue = [];
  #queueSize;
  #max;

  constructor(max, queueSize) {
    this.#max = max;
    this.#queueSize = queueSize >= max ? (max - 1) : (queueSize <= 0) ? 1 : queueSize;
  }

  getRndNum() {
    let r = Math.floor(Math.random() * this.#max);

    while (this.#queue.includes(r)) {
      r = Math.floor(Math.random() * this.#max);
    }

    if (this.#queue.length >= this.#queueSize) {
      this.#queue.shift();
    }

    this.#queue.push(r);
    return r;
  }
}