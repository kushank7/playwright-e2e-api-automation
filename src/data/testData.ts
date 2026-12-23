import { Credentials, CustomerInfo } from './types';

export const USERS: Record<'standard' | 'locked' | 'invalid' | 'empty', Credentials> = {
  standard: {
    username: process.env.TEST_USERNAME || 'standard_user',
    password: process.env.TEST_PASSWORD || 'secret_sauce',
  },
  locked: {
    username: process.env.LOCKED_USERNAME || 'locked_out_user',
    password: process.env.TEST_PASSWORD || 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
  empty: {
    username: '',
    password: '',
  },
};

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
  onesie: 'Sauce Labs Onesie',
  redTShirt: 'Test.allTheThings() T-Shirt (Red)',
} as const;

export const CHECKOUT_CUSTOMER: CustomerInfo = {
  firstName: 'Aarav',
  lastName: 'Sharma',
  postalCode: '110001',
};

export const ERROR_MESSAGES = {
  usernameRequired: 'Username is required',
  passwordRequired: 'Password is required',
  invalidCredentials: 'Username and password do not match any user in this service',
  lockedOut: 'Sorry, this user has been locked out.',
  protectedRoute: "You can only access '/inventory.html' when you are logged in.",
  firstNameRequired: 'First Name is required',
  lastNameRequired: 'Last Name is required',
  postalCodeRequired: 'Postal Code is required',
} as const;

export const TAX_RATE = 0.08;
