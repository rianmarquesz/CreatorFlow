"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { ProjectRequestBody, ApiError } from "@/types/project";

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    videoTopic: "",
    niche: "",
    style: "",
    duration: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.videoTopic.trim()) {
      newErrors.videoTopic = "O tópico do vídeo é obrigatório";
    }

    if (!formData.niche.trim()) {
      newErrors.niche = "O nicho é obrigatório";
    }

    if (!formData.style) {
      newErrors.style = "Selecione um estilo";
    }

    if (!formData.duration) {
      newErrors.duration = "Selecione uma duração estimada";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const requestBody: ProjectRequestBody = {
        topic: formData.videoTopic.trim(),
        niche: formData.niche.trim(),
        style: formData.style,
        duration: formData.duration,
      };

      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as ApiError;
        throw new Error(errorData.error || "Erro ao gerar script");
      }

      // Navegar para página de resultado
      router.push(`/projects/${data.id}`);
    } catch (error) {
      console.error("Error generating script:", error);
      
      if (error instanceof Error) {
        setErrors({
          submit: error.message,
        });
      } else {
        setErrors({
          submit: "Erro inesperado. Tente novamente.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4 py-16">
      <main className="w-full max-w-2xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
            CreatorFlow AI
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300 sm:text-xl">
            Transforme suas ideias em scripts profissionais com o poder da
            inteligência artificial. Crie conteúdo de qualidade em segundos.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800 sm:p-8 md:p-10"
        >
          <div className="space-y-6">
            {/* Video Topic Input */}
            <div>
              <label
                htmlFor="videoTopic"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Video Topic <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="videoTopic"
                name="videoTopic"
                value={formData.videoTopic}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400"
                placeholder="Ex: Como criar conteúdo para redes sociais"
              />
              {errors.videoTopic && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.videoTopic}
                </p>
              )}
            </div>

            {/* Niche Input */}
            <div>
              <label
                htmlFor="niche"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Niche <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="niche"
                name="niche"
                value={formData.niche}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400"
                placeholder="Ex: Marketing Digital, Tecnologia, Lifestyle"
              />
              {errors.niche && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.niche}
                </p>
              )}
            </div>

            {/* Style Select */}
            <div>
              <label
                htmlFor="style"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Style <span className="text-red-500">*</span>
              </label>
              <select
                id="style"
                name="style"
                value={formData.style}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-blue-400"
              >
                <option value="">Selecione um estilo</option>
                <option value="educational">Educational</option>
                <option value="storytelling">Storytelling</option>
                <option value="viral">Viral</option>
                <option value="documentary">Documentary</option>
              </select>
              {errors.style && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.style}
                </p>
              )}
            </div>

            {/* Duration Select */}
            <div>
              <label
                htmlFor="duration"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Estimated Duration <span className="text-red-500">*</span>
              </label>
              <select
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-blue-400"
              >
                <option value="">Selecione uma duração</option>
                <option value="1-3">1–3 minutes</option>
                <option value="5-8">5–8 minutes</option>
                <option value="10-15">10–15 minutes</option>
              </select>
              {errors.duration && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.duration}
                </p>
              )}
            </div>

            {/* Error Message */}
            {errors.submit && (
              <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-900/20 dark:text-red-400">
                <p className="font-medium">Erro ao gerar script:</p>
                <p>{errors.submit}</p>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-blue-600 px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="h-5 w-5 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Gerando...
                  </span>
                ) : (
                  "Generate Content"
                )}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
