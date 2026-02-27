export class GetPortfolioData {
  constructor(repository) {
    this.repository = repository;
  }

  execute() {
    return this.repository.getProfile();
  }
}
