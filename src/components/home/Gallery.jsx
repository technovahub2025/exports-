import './Gallery.css';

const galleryImages = [
  { src: 'chilli.png', alt: 'Dried red chillies in a bowl' },
  { src: 'Garlic-2.jpg', alt: 'Garlic bulbs and cloves' },
  { src: 'Hydrated-Garlic-Flakes.jpg', alt: 'Garlic flakes' },
  { src: 'coconut.png', alt: 'Workers gathering coconuts in a palm grove' },
  { src: 'galleryImg5.png', alt: 'Coconuts piled inside a warehouse' },
  { src: 'galleryImg2.png', alt: 'Workers sorting and bagging coconuts inside a warehouse' },
  { src: 'galleryImg1.png', alt: 'Rows of yellow sacks outside a packing shed' },
  { src: 'coco-coir.png', alt: 'Loose coconut coir fibers' },
  { src: 'TurmericFinger.png', alt: 'Dried turmeric fingers in a bowl' },
  { src: 'Dehydrated-Minced-Onion.png', alt: 'Dehydrated minced onion' },
  { src: 'red-chilli-powder.png', alt: 'Ground red chilli powder' },
  { src: 'Dehydrated-Onion-Powder.png', alt: 'Dehydrated onion powder' },
  { src: 'turmericPowder.png', alt: 'Ground turmeric powder' },
  { src: 'galleryImg4.png', alt: 'Green sacks stacked outside a warehouse' },
  { src: 'galleryImg3.png', alt: 'Rows of pink sacks inside a packing shed' },
  { src: 'galleryImg6.png', alt: 'Shipping container beside rows of packed green sacks' },
  { src: 'turmeric.png', alt: 'Fresh turmeric roots and slices' },
  { src: 'Onion.png', alt: 'Fresh red onions' },
  { src: 'coco-peat-blocks.png', alt: 'Compressed coco peat blocks' },
];

const uniqueImages = [...new Map(galleryImages.map((image) => [image.src, image])).values()];
const columnCount = 3;
const galleryColumns = Array.from({ length: columnCount }, (_, columnIndex) =>
  uniqueImages.filter((_, imageIndex) => imageIndex % columnCount === columnIndex)
);

function GalleryColumn({ images, reverse = false }) {
  return (
    <div className={`gallery-section__column ${reverse ? 'gallery-section__column--reverse' : ''}`}>
      <div className="gallery-section__track">
        {images.map(({ src, alt }) => (
          <div className="gallery-section__item" key={src}>
            <img src={`/assets/images/${src}`} alt={alt} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Gallery() {
  return (
    <section className="gallery-section">
      <div className="gallery-section__container">

        <div className="gallery-section__heading">
          <div className="gallery-section__eyebrow">
            <span>✦</span>
            Gallery
          </div>

          <h2>Our Gallery</h2>

          <p>
            Explore moments from our products, operations and global export journey.
          </p>
        </div>

        <div className="gallery-section__marquee">
          <div className="gallery-section__layout">
            {galleryColumns.map((images, columnIndex) => (
              <GalleryColumn key={columnIndex} images={images} reverse={columnIndex === 1} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Gallery;
