# The sole purpose of this project is to practice solid principles in nestjs

## SRP: Single Responsibility Principle
  A class should only have one reason to change. This means a class should have a single, focused job/responsibility

## OCP: Open-close Principle
  Software entities should be open for extension, but closed for modification. New features should be added without altering existing code, and this increases stability and flexibility

## LSP: Liskov Substitution Principle
  Subtypes should be substitutable for base types. A sub class should work in place of a parent class wthout causing errors.

## ISP: Interface Segregation Principle
  Classes modules should not be forced to depend on interfaces they don't use. This encourages creating small, more specific interfaces, instead of one large, all-purpose interface.

## DIP: Dependency Inversion Principle
High-level modules should not depend on low-level modules. Both should depend on abstractions, which should not depend on details, but details should depend on abstractions. And this helps with component decoupling.