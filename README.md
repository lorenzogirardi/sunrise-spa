# CommerceTools demo project - Vue SunriseSPA

## Links

[Demo Sunrise website](https://demo.commercetools.com/)

[Sunrise frontend](https://docs.commercetools.com/sdk/sunrise)

[Sunrise CommerceTools demo data](https://docs.commercetools.com/sdk/sunrise-data)

### Start guide

You need to install the dependencies with `yarn install --frozen-lockfile`, then you can start the project with `yarn start`.

If you want to use the default merchant center project there is no need to add a `.env` file, if you want to connect to your own merchant center project you need to [set this up](https://github.com/commercetools/sunrise-spa/tree/development/Docs#Environment-variables)

```bash
yarn start
```

## AI Bot Friendliness with JSON-LD

This project includes an implementation of JSON-LD (JSON for Linking Data) on product detail pages to make the website more "AI bot friendly". This structured data helps search engines and other automated bots understand the content of the product pages, which can lead to better SEO and more accurate information extraction.

### How it Works

The implementation uses a Vue composable (`composition/useJsonLD.js`) to dynamically generate a `<script type="application/ld+json">` tag in the `<head>` of the product detail pages. This script contains structured data about the product, following the `schema.org/Product` vocabulary.

### Testing and Validation

You can validate the implementation using the following methods:

1.  **Browser DevTools:** Navigate to any product detail page, open your browser's developer tools, and inspect the `<head>` of the page. You should find a `<script type="application/ld+json">` tag containing the product's structured data.
2.  **Google's Rich Results Test:** Use Google's [Rich Results Test](https://search.google.com/test/rich-results) to analyze a product page URL. It will show you if the structured data is valid and can be processed by Google.
3.  **Schema Markup Validator:** Use the [Schema Markup Validator](https://validator.schema.org/) to validate the structured data against the schema.org vocabulary.

### Measuring Effectiveness with AI Interfaces (KPIs)

To measure the impact of the JSON-LD implementation, you can perform a qualitative analysis using AI language models like ChatGPT. The goal is to see if the AI can more easily and accurately extract product information with the JSON-LD present.

**Process:**

1.  **Set up two versions of the site:** One with the JSON-LD feature enabled (the current version) and one without (an earlier commit before this feature was added).
2.  **Choose a set of products:** Select 5-10 products from the website to use for testing.
3.  **Formulate questions:** Create a standard set of questions to ask the AI about each product.
4.  **Test both versions:** For each product, provide the URL to the AI and ask the questions. Do this for both the version with and without JSON-LD.
5.  **Analyze the results:** Compare the AI's answers for both versions.

**Key Performance Indicators (KPIs):**

*   **Accuracy of Information:**
    *   **Question:** "What is the price of the product at this URL: [product_url]?"
    *   **Measure:** Compare the AI's answer to the actual price on the page. The accuracy should be higher for the version with JSON-LD.
*   **Completeness of Information:**
    *   **Question:** "Provide a summary of the product at this URL: [product_url]. Include its name, price, and SKU."
    *   **Measure:** Does the AI provide all the requested information? The completeness of the summary should be better with JSON-LD.
*   **Reduced Hallucinations:**
    *   **Question:** "What are the available sizes for the product at this URL: [product_url]?" (Note: size information may not be in the current JSON-LD, this is an example of a question that could be used if the schema is extended).
    *   **Measure:** Does the AI invent information or correctly state that the information is not available? With JSON-LD, the AI should be less likely to "hallucinate" or make up information.
*   **Speed of Response:**
    *   **Measure:** While harder to quantify, you may notice that the AI responds faster when it can parse structured data instead of the entire HTML document.

**Example Evidence:**

When testing, you would present the evidence like this:

**Product:** "Cool T-Shirt"

| Question                               | Without JSON-LD                                                                 | With JSON-LD                                       |
| -------------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------- |
| What is the price of this product?     | "I'm sorry, I can't find the price on that page." or an incorrect price.         | "The price of the product is $25.99." (Correct)    |
| What is the SKU for this product?      | "I am unable to locate the SKU."                                                | "The SKU for this product is 12345-ABC." (Correct) |

By comparing the responses, you can build a strong case for the effectiveness of the JSON-LD implementation in making the website more AI bot friendly.
