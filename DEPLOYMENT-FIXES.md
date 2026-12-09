# Deployment fixes applied

This review was performed on the uploaded frontend source.

## Changes

- Removed the duplicate `admin` property from the Redux reducer's `initialState` in `src/store/reducer/userAppStorage.js`.
- Updated `src/screens/SendToAccount.jsx` so `fetchTransfers` is memoized with `useCallback` and included in the effect dependencies.
- Updated the account-selection effect to depend on `accounts` and `sourceAccount`, and only set the initial source account when one has not already been selected.
- Removed unused bank-handler functions whose only button references were inside a commented-out JSX block.
- Removed an unused `isShow` state from `SendToAccount.jsx`.
- Added stable keys and explicit values to the account `<option>` elements.
- Removed unused card-transfer fetching/state and unused `isShow`/`color` variables from `src/screens/SendToCard.jsx`; that transfer list was not rendered or read anywhere in the component.
- Confirmed `src/utils/validation.js` in this archive already contains the earlier regex and strict-equality fixes.

## Validation limitation

A production build could not be run in this environment because dependencies were not installed. `npm ci` timed out while fetching packages, and `npm run build` therefore stopped with `react-scripts: not found`. Run `npm ci` and then `npm run build` in the project environment before deploying.

## Follow-up observation

`src/components/Modal/AuthModal.js` imports `buyCrypto`, `sellCrypto`, and `convertCrypto` from `userAppStorage.js`, but those exports are not present in that file. `AuthModal` is not imported anywhere in the current source tree, so it is not currently part of the application bundle. If this component is reintroduced, its crypto actions must be implemented or its imports removed first.
