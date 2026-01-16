import { render, screen } from "@testing-library/react";
import UserAccount from "../../src/components/UserAccount";
import { User } from "../../src/entities";

describe("UserAccount", () => {
  it("should render user name", () => {
    const testUser: User = {
      id: 12345,
      name: "John",
    };
    render(<UserAccount user={testUser} />);
    const userName = screen.getByText("John");
    expect(userName).toBeInTheDocument();
  });

  it("should render edit button when user is an admin", () => {
    const testUser: User = {
      id: 12345,
      name: "John",
      isAdmin: true,
    };
    render(<UserAccount user={testUser} />);

    const editButton = screen.getByRole("button");
    expect(editButton).toBeInTheDocument();
    expect(editButton).toHaveTextContent(/edit/i);
  });

  it("should NOT render edit button when user is NOT an admin", () => {
    const testUser2: User = {
      id: 12345,
      name: "Stanley",
      isAdmin: false,
    };
    render(<UserAccount user={testUser2} />);

    const editButton = screen.queryByRole("button");
    expect(editButton).not.toBeInTheDocument();
  });
});
