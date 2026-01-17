import { render, screen } from "@testing-library/react";
import ExpandableText from "../../src/components/ExpandableText";
import userEvent from "@testing-library/user-event";

describe("ExpandableText", () => {
  const limit = 255;
  const longText =
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit quidem excepturi minima enim beatae. Minima ab magnam officia nesciunt itaque minus eos labore. Ratione magni animi nulla nihil mollitia reiciendis maiores necessitatibus consequuntur molestiae iste. Id, quaerat quis. Unde aliquam et reprehenderit sed eius fugiat, minima velit, quas vitae commodi iusto. Illum temporibus quis quo earum exercitationem, sequi fugiat a omnis placeat minus vero quos vitae, adipisci eos quasi qui vel quisquam necessitatibus? Natus obcaecati distinctio veritatis neque praesentium tempore cumque labore corrupti totam eligendi odio perspiciatis incidunt cum, nemo et exercitationem nostrum voluptatem libero. Ex porro dignissimos maiores reprehenderit.";
  const truncatedText = longText.substring(0, limit) + "...";

  it("should not render show more button if text is short", () => {
    const text = "Short text";
    render(<ExpandableText text={text} />);

    expect(screen.getByText(text)).toBeInTheDocument();
    const button = screen.queryByRole("button");
    expect(button).not.toBeInTheDocument();
  });

  it("should show more button and initially truncate text if over 255", async () => {
    render(<ExpandableText text={longText} />);

    expect(screen.getByText(truncatedText)).toBeInTheDocument();

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent(/more/i);
  });

  it("clicking the show more button should show the rest of the text & button should change", async () => {
    const longText =
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit quidem excepturi minima enim beatae. Minima ab magnam officia nesciunt itaque minus eos labore. Ratione magni animi nulla nihil mollitia reiciendis maiores necessitatibus consequuntur molestiae iste. Id, quaerat quis. Unde aliquam et reprehenderit sed eius fugiat, minima velit, quas vitae commodi iusto. Illum temporibus quis quo earum exercitationem, sequi fugiat a omnis placeat minus vero quos vitae, adipisci eos quasi qui vel quisquam necessitatibus? Natus obcaecati distinctio veritatis neque praesentium tempore cumque labore corrupti totam eligendi odio perspiciatis incidunt cum, nemo et exercitationem nostrum voluptatem libero. Ex porro dignissimos maiores reprehenderit.";
    render(<ExpandableText text={longText} />);

    const button = screen.getByRole("button");

    const user = userEvent.setup();
    await user.click(button);

    expect(screen.getByText(longText)).toBeInTheDocument();

    expect(button).toHaveTextContent(/less/i);
  });

  it("clicking the show less button should collapse text & button should change", async () => {
    const longText =
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit quidem excepturi minima enim beatae. Minima ab magnam officia nesciunt itaque minus eos labore. Ratione magni animi nulla nihil mollitia reiciendis maiores necessitatibus consequuntur molestiae iste. Id, quaerat quis. Unde aliquam et reprehenderit sed eius fugiat, minima velit, quas vitae commodi iusto. Illum temporibus quis quo earum exercitationem, sequi fugiat a omnis placeat minus vero quos vitae, adipisci eos quasi qui vel quisquam necessitatibus? Natus obcaecati distinctio veritatis neque praesentium tempore cumque labore corrupti totam eligendi odio perspiciatis incidunt cum, nemo et exercitationem nostrum voluptatem libero. Ex porro dignissimos maiores reprehenderit.";
    render(<ExpandableText text={longText} />);

    const showMoreButton = screen.getByRole("button", { name: /more/i });
    const user = userEvent.setup();
    await user.click(showMoreButton);

    const showLessButton = screen.getByRole("button", { name: /less/i });
    await user.click(showLessButton);

    expect(screen.getByText(truncatedText)).toBeInTheDocument();

    expect(showMoreButton).toHaveTextContent(/more/i);
  });
});
