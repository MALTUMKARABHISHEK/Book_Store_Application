# Title

        Interactive Book Store Application


## Objective

Build an application that allows users to browse and search for books, view book details, add books to a shopping cart, and place an order.
## Tech Stack

    Frontend - React JS (React Router, Redux or React Context API, CSS or CSS frameworks, Git, and GitHub for hosting the repository.)

## Completion Instructions

### Functionality

#### Must Have
    Build a ReactJS application with multiple pages/components, including Home, Book Listing, Book Details, Shopping Cart, and Checkout pages.
    Implement features such as book search, book filtering, adding to cart, removing from cart, and order placement.

#### Nice to Have

Bonus tasks include implementing user authentication, unit tests, and deploying the application on a hosting platform.

Page: Home

    Page Details:
        Header - links for pages Home, Book List, Cart
        Banner - Heading, description, and “Explore Books” Button
    Navigation:

Page: Book List

    Page Details:
        Header - links for pages Home, Book List, Cart, Book Items, Search, Filter
    Navigation:
        "Book List" link in Header
        "Explore Books" Button
        "Back" Button in Book Details Page

Page: Book Details

    Page Details:
        Book detailed Information
        "Add to cart" Button
        "Back" button
    Navigation: Each Book Item in Book List Page

Page: Cart

    Page Details:
        Cart Items,
        "Remove" Button
        Order Summary
        "Checkout" Button
    Navigation:
        "Cart" link in Header
        "Back" Button in Checkout Page

Page: Checkout

    Page Details:
        "Back" Button,
        Order Form (Personal Details, Summary, Place Order)
    Navigation:
        Checkout in Cart
### Guidelines to develop a project

#### Must Have

    List the necessary guidelines to follow while developing the project, mentioned in the Assignment, if any

#### Nice to Have

    List the additional/suggested guidelines to follow while developing the project, mentioned in the Assignment, if any

### Submission Instructions

## Routes

| Page         | Route        | path              |
|--------------|--------------|-------------------|
| home         | home         | /                 |
| book-list    | book_list    | /book             |
| book_details | book_details | /book_details/:iD |
| cart         | cart         | /cart             |
| checkout     | checkout     | /checkout         |
| Not Found    | Not Found    | /Not found        |

#### Must Have

Utilize GitHub

    Commit code regularly and commit messages should be clear
    Include a README file explaining the project setup, usage instructions, and any additional information
    The repo should be well organized and easy to understand.
    The code should be clean, modular, and well-structured

The application should be visually appealing.
The application should handle all the errors.
#### Nice to Have

Implement Unit Tests
## Resources

### Design files

Home, Book Lists, Book Details, Shopping Cart, Checkout

references: "https://www.crossword.in/"

### APIs
Books, Book Details, Search

reference:  "api.itbook.store"
    
### Third-party packages
    Icon:rect-icons
    loader:react-loader-spinner
    Range Slider:rc-slider