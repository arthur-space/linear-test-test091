module Chunkable
  extend ActiveSupport::Concern

  class_methods do
    def search(q)
      query_embedding = open_ai.embed(text: q).embedding
      Chunk.nearest_neighbors(:embedding, query_embedding, distance: "cosine").first(2).map(&:chunkable).uniq
    end
  end

  def chunk!
    chunks.destroy_all

    Langchain::Chunker::RecursiveText.new(
      chunkable_s,
      chunk_size: 1536,
      chunk_overlap: 200,
      separators: chunkable_separators
    ).chunks.each do |chunk|
      content = chunk.text
      embedding = open_ai.embed(text: content).embedding
      chunks.create!(content: content, embedding: embedding)
    end
  end
end