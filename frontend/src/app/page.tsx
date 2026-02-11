"use client";

import { useState, useRef, FormEvent, useEffect } from "react";
import { generatePosts, streamCompetitorAnalysis, normalizeError, type Product, type Tone, type NormalizedError } from "../api";
import {
  SidebarLayout,
  ErrorDisplay,
  FormField,
  Input,
  Textarea,
  Select,
  Button,
  ImageUpload,
  Toggle,
  CompetitorReport,
  TwitterPreview,
  InstagramPreview,
  LinkedInPreview,
  TwitterSkeleton,
  InstagramSkeleton,
  LinkedInSkeleton,
  PlatformTabs,
  type TabId,
} from "../components";
import { TONE_OPTIONS } from "../constants";

interface SocialMediaPost {
  platform: "twitter" | "instagram" | "linkedin";
  content: string;
}

export default function Home() {
  const [product, setProduct] = useState<Product>({
    name: "",
    description: "",
    price: 0,
    category: "",
    tone: "friendly",
  });
  const [productImages, setProductImages] = useState<File[]>([]);
  const [posts, setPosts] = useState<SocialMediaPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<NormalizedError | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("twitter");
  const [competitorAnalysisEnabled, setCompetitorAnalysisEnabled] = useState(false);
  const [competitorReport, setCompetitorReport] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStatus, setAnalysisStatus] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
  return () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };
}, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    tabsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (!formRef.current?.checkValidity()) {
      formRef.current?.reportValidity();
      return;
    }

    let insights: string | undefined;

    if (competitorAnalysisEnabled) {
      setIsAnalyzing(true);
      setCompetitorReport("");
      setAnalysisStatus("Starting analysis...");
      setActiveTab("strategy");

      abortControllerRef.current = new AbortController();
      let accumulated = "";

      try {
        for await (const event of streamCompetitorAnalysis(product, abortControllerRef.current.signal)) {
          switch (event.type) {
            case "status":
              setAnalysisStatus(event.data);
              break;
            case "delta":
              accumulated += event.data;
              setCompetitorReport(accumulated);
              break;
            case "done":
              break;
          }
        }
        insights = accumulated;
      } catch (err) {
        setError(normalizeError(err));
        return;
      } finally {
        setIsAnalyzing(false);
        setAnalysisStatus("");
        abortControllerRef.current = null;
      }
    }

    setIsLoading(true);

    try {
      const result = await generatePosts(product, productImages, insights);
      setPosts(result.posts);
      setActiveTab("twitter");
    } catch (err) {
      setError(normalizeError(err));
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldError = (fieldName: string): string | undefined => {
    return error?.fieldErrors.find((e) => e.field === `product.${fieldName}`)?.message;
  };

  const handleInputChange = (field: keyof Product, value: string | number) => {
    setProduct({ ...product, [field]: value });
    if (error?.fieldErrors.length) {
      setError({
        ...error,
        fieldErrors: error.fieldErrors.filter((e) => e.field !== `product.${field}`),
      });
    }
  };

  const activePosts = activeTab !== "strategy" ? posts.filter((p) => p.platform === activeTab) : [];

  return (
    <SidebarLayout
      sidebar={
        <>
          <h1 className="text-2xl font-bold mb-6">Social Media Post Generator</h1>

          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="space-y-4 mb-6">
              <FormField
                label="Product Name"
                htmlFor="name"
                required
                error={getFieldError("name")}
              >
                <Input
                  id="name"
                  type="text"
                  error={!!getFieldError("name")}
                  value={product.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="EcoBottle Pro"
                  required
                  minLength={1}
                  maxLength={200}
                  pattern=".*\S+.*"
                  title="Product name is required and cannot be only whitespace"
                />
              </FormField>

              <FormField
                label="Description"
                htmlFor="description"
                required
                error={getFieldError("description")}
                hint={`${product.description.length} / 5000 characters${
                  product.description.length < 10 && product.description.length > 0
                    ? " (minimum 10 characters)"
                    : ""
                }`}
              >
                <Textarea
                  id="description"
                  error={!!getFieldError("description")}
                  rows={3}
                  value={product.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Revolutionary reusable water bottle with built-in UV purification..."
                  required
                  minLength={10}
                  maxLength={5000}
                  title="Description must be between 10 and 5000 characters"
                />
              </FormField>

              <FormField
                label="Price ($)"
                htmlFor="price"
                required
                error={getFieldError("price")}
              >
                <Input
                  id="price"
                  type="number"
                  error={!!getFieldError("price")}
                  value={product.price || ""}
                  onChange={(e) => handleInputChange("price", parseFloat(e.target.value) || 0)}
                  placeholder="49.99"
                  required
                  min={0.01}
                  max={1000000000}
                  step={0.01}
                  title="Price must be a positive number"
                />
              </FormField>

              <FormField label="Category" htmlFor="category">
                <Input
                  id="category"
                  type="text"
                  value={product.category || ""}
                  onChange={(e) => handleInputChange("category", e.target.value)}
                  placeholder="Health & Wellness"
                  maxLength={100}
                />
              </FormField>

              <FormField
                label="Tone/Style"
                htmlFor="tone"
                hint="Choose the tone that best represents your brand voice"
              >
                <Select
                  id="tone"
                  value={product.tone}
                  onChange={(e) => handleInputChange("tone", e.target.value as Tone)}
                >
                  {TONE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label} - {option.description}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField
                label="Product Images (optional)"
                htmlFor="images"
                hint="Upload up to 3 product images to enhance post generation"
              >
                <ImageUpload
                  onImagesChange={setProductImages}
                  maxImages={3}
                  maxSizeMB={5}
                />
              </FormField>
            </div>

            <div className="pt-2 pb-4">
                <Toggle
                  checked={competitorAnalysisEnabled}
                  onChange={setCompetitorAnalysisEnabled}
                  label="Smart Competitor Analysis"
                  disabled={isLoading || isAnalyzing}
                />
                <p className="text-xs text-gray-500 mt-1.5 ml-14">
                  Searches the web for competitor insights before generating posts
                </p>
              </div>

            {error && <ErrorDisplay error={error} />}

            <Button
              type="submit"
              isLoading={isLoading || isAnalyzing}
              loadingText={isAnalyzing ? "Analyzing competitors..." : "Crafting your posts..."}
            >
              Generate Posts
            </Button>
          </form>
        </>
      }
    >
      <div ref={tabsRef}>
        <PlatformTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          hasPosts={posts.length > 0}
          isAnalyzing={isAnalyzing}
          hasReport={!!competitorReport}
        />
      </div>
      <div className="flex flex-col gap-4 mt-4 h-[90vh] overflow-y-auto" >
        {activeTab === "strategy" && (
          (competitorReport || isAnalyzing) ? (
            <CompetitorReport
              content={competitorReport}
              isStreaming={isAnalyzing}
              status={analysisStatus}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
              <span className="text-3xl mb-3">⚡</span>
              <p className="text-base font-medium text-gray-500 mb-1">Competitor Analysis</p>
              <p className="text-sm max-w-xs">
                Enable the <span className="font-medium text-gray-600">Smart Competitor Analysis</span> toggle in the form to generate competitive insights before crafting your posts.
              </p>
            </div>
          )
        )}
        {activeTab !== "strategy" && (
          <>
            {!isLoading && posts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                <p className="text-lg font-medium text-gray-500 mb-1">No previews yet</p>
                <p className="text-sm">Fill in your product details and hit Generate to preview your posts.</p>
              </div>
            )}

            {isLoading && (
              <>
                {activeTab === "twitter" && <TwitterSkeleton />}
                {activeTab === "instagram" && <InstagramSkeleton />}
                {activeTab === "linkedin" && <LinkedInSkeleton />}
              </>
            )}

            {!isLoading && activePosts.map((post, i) => (
              <div key={i} className={`${i > 0 ? "mt-6" : ""}`}>
                {post.platform === "twitter" && <TwitterPreview content={post.content} />}
                {post.platform === "instagram" && <InstagramPreview content={post.content} />}
                {post.platform === "linkedin" && <LinkedInPreview content={post.content} />}
              </div>
            ))}
          </>
        )}
      </div>
    </SidebarLayout>
  );
}
