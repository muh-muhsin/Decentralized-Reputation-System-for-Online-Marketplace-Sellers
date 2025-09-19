# Decentralized Reputation System for Online Marketplace Sellers

![Stacks](https://img.shields.io/badge/Stacks-Blockchain-purple)
![Clarity](https://img.shields.io/badge/Smart_Contract-Clarity-blue)
![License](https://img.shields.io/badge/License-ISC-green)
![Tests](https://img.shields.io/badge/Tests-Vitest-yellow)

A decentralized reputation system built on the Stacks blockchain that enables transparent, tamper-proof reviews for online marketplace sellers. This system provides a trustless mechanism for buyers to rate sellers while implementing anti-spam measures and community moderation features.

## 🌟 Features

- **Decentralized Reviews**: Trustless review system stored immutably on the Stacks blockchain
- **Stake-Based Fraud Prevention**: Requires STX deposits to submit reviews, preventing spam and manipulation
- **Community Moderation**: Community-driven flagging system with automatic content hiding
- **Real-Time Aggregates**: Efficient O(1) reputation calculations including Bayesian averaging
- **Edit Window**: Time-limited review editing with automatic aggregate updates
- **Seller Management**: Seller registration with customizable aliases and activity status

## 🏗️ Architecture

### Core Components

1. **Seller Registration**: Principals can register as sellers with optional aliases
2. **Review System**: Buyers submit ratings (1-5) with optional comments
3. **Staking Mechanism**: Anti-spam protection through STX deposits
4. **Flagging System**: Community-based content moderation
5. **Aggregation Engine**: Real-time reputation calculations

### Data Structures

- **Sellers Map**: `principal -> { alias, joined-height, is-active }`
- **Reviews Map**: `uint -> { seller, reviewer, rating, comment, timestamps, moderation-flags }`
- **Aggregates Map**: `principal -> { count, sum }` for O(1) calculations
- **Stakes Maps**: Tracks reviewer deposits and review-specific stakes
- **Flags Map**: Community moderation tracking

## 🚀 Getting Started

### Prerequisites

- [Clarinet](https://github.com/hirosystems/clarinet) - Stacks smart contract development tool
- [Node.js](https://nodejs.org/) (v16+)
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Decentralized-Reputation-System-for-Online-Marketplace-Sellers
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Verify Clarinet installation:
   ```bash
   clarinet --version
   ```

### Development Setup

1. Check project configuration:
   ```bash
   clarinet check
   ```

2. Run the development console:
   ```bash
   clarinet console
   ```

3. Deploy to local devnet:
   ```bash
   clarinet integrate
   ```

## 🧪 Testing

The project uses Vitest with Clarinet SDK for comprehensive testing.

### Run Tests

```bash
# Run all tests
npm test

# Run tests with coverage and cost analysis
npm run test:report

# Watch mode for development
npm run test:watch
```

### Test Structure

- `tests/reputation-market.test.ts` - Main test suite
- Tests cover:
  - Seller registration and management
  - Review creation and editing
  - Staking mechanism
  - Community flagging
  - Reputation aggregation
  - Edge cases and error handling

## 📖 Usage

### For Sellers

1. **Register as a Seller**:
   ```clarity
   (contract-call? .reputation-market register-seller (some "MyStore"))
   ```

2. **Toggle Active Status**:
   ```clarity
   (contract-call? .reputation-market set-seller-active false)
   ```

### For Reviewers

1. **Deposit Stake**:
   ```clarity
   (contract-call? .reputation-market deposit-stake u1000000) ;; 1 STX
   ```

2. **Create Review**:
   ```clarity
   (contract-call? .reputation-market create-review 
     'ST1SELLER... 
     u5 
     (some "Excellent service!") 
     u100000) ;; 0.1 STX stake
   ```

3. **Edit Review** (within edit window):
   ```clarity
   (contract-call? .reputation-market edit-review 
     u1 
     u4 
     (some "Good service, updated review"))
   ```

### For Community

1. **Flag Inappropriate Content**:
   ```clarity
   (contract-call? .reputation-market flag-review u1)
   ```

### Reading Data

- **Get Seller Reputation**:
  ```clarity
  (contract-call? .reputation-market get-aggregates 'ST1SELLER...)
  (contract-call? .reputation-market get-average-x100 'ST1SELLER...)
  ```

- **Get Review Details**:
  ```clarity
  (contract-call? .reputation-market get-review u1)
  ```

## ⚙️ Configuration

Key system parameters (defined in contract constants):

- `MIN_RATING`: 1
- `MAX_RATING`: 5
- `EDIT_WINDOW`: Time limit for review editing
- `MIN_STAKE`: Minimum STX required per review
- `FLAG_THRESHOLD`: Flags needed to auto-hide content
- `PRIOR_MEAN_X100`: Bayesian prior for new sellers
- `PRIOR_WEIGHT`: Weight of Bayesian prior

## 🔧 Smart Contract Details

### Public Functions

- `register-seller(alias)` - Register as a marketplace seller
- `set-seller-active(active)` - Toggle seller's active status
- `deposit-stake(amount)` - Add STX to reviewer's stake balance
- `create-review(seller, rating, comment, stake)` - Submit a new review
- `edit-review(id, rating, comment)` - Modify existing review
- `flag-review(id)` - Flag inappropriate content
- `reclaim-stake(id)` - Withdraw stake from unflagged review

### Read-Only Functions

- `get-seller(principal)` - Seller information
- `get-review(id)` - Review details
- `get-aggregates(seller)` - Raw reputation data
- `get-average-x100(seller)` - Simple average rating
- `get-bayesian-average-x100(seller)` - Bayesian smoothed average

## 🛡️ Security Features

- **Principal-based Identity**: Uses Stacks principals for reliable user identification
- **Stake-based Anti-spam**: Economic disincentive for malicious reviews
- **Community Moderation**: Distributed flagging system
- **Immutable Core Data**: Seller and reviewer principals cannot be changed
- **Time-limited Editing**: Prevents long-term manipulation
- **Automatic Aggregate Updates**: Maintains data consistency

## 📊 Project Structure

```
├── contracts/
│   └── reputation-market.clar          # Main smart contract
├── tests/
│   └── reputation-market.test.ts       # Test suite
├── settings/
│   └── Devnet.toml                     # Development network config
├── Clarinet.toml                       # Project configuration
├── package.json                        # Node.js dependencies
├── tsconfig.json                       # TypeScript configuration
├── vitest.config.js                    # Test configuration
└── contract information.txt            # Detailed specification
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow Clarity best practices
- Write comprehensive tests for new features
- Update documentation for API changes
- Use meaningful commit messages
- Ensure all tests pass before submitting PR

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🔗 Resources

- [Stacks Documentation](https://docs.stacks.co/)
- [Clarity Language Reference](https://docs.stacks.co/clarity/)
- [Clarinet Documentation](https://docs.hiro.so/clarinet/)
- [Stacks.js SDK](https://github.com/hirosystems/stacks.js)

## 🏆 Acknowledgments

- Built with [Clarinet](https://github.com/hirosystems/clarinet) for Stacks development
- Tested with [Vitest](https://vitest.dev/) and Clarinet SDK
- Inspired by decentralized reputation systems and marketplace trust mechanisms

---

**Note**: This is a development project. Please conduct thorough security audits before deploying to mainnet.