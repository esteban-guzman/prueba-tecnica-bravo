export class InvalidMoneyOperationException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidMoneyOperationException';
    Object.setPrototypeOf(this, InvalidMoneyOperationException.prototype);
  }
}
