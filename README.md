# Dynamic Module Loading

reference: [ng-packagr](https://github.com/ng-packagr/ng-packagr/tree/main)

BuildPackage/Library
- add pnpm-workspace.yaml
    - check package.json dependencies are correct, this project uses `pnpm`

- pnpm install from repo root `(angular-app\)`
```bash
$ pnpm install
$ pnpm ng-packagr -p projects\my-lib\ng-package.json
$ cd projects\my-lib\dist
$ pnpm link 
```

_Note: try running pnpm link as admin if it doesn't work_

to rebuild package/library just run
```bash
$ pnpm exec ng build my-app
```

Build Angular CLI
```bash
$ cd projects/my-app
$ pnpm install
$ pnpm link @projects/my-lib
$ pnpm exec ng build my-app
$ pnpm exec ng serve my-app
```

_Note: try running pnpm link as admin if it doesn't work_



## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
