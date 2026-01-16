import { render, screen } from "@testing-library/react";
import ProductImageGallery from "../../src/components/ProductImageGallery";

describe("ProductImageGallery", () => {
  it("should render nothing when the imageUrls list is empty", () => {
    const { container } = render(<ProductImageGallery imageUrls={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("should render the images from the imageUrls list", () => {
    const imageUrls = ["dog.jpg", "cat.jpg", "fish.jpg"];
    render(<ProductImageGallery imageUrls={imageUrls} />);
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(3);

    images.forEach((image, i) => {
      expect(image).toHaveAttribute("src", imageUrls[i]);
    });
  });
});
