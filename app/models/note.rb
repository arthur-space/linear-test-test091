class Note < ApplicationRecord
  include Chunkable
  has_many :chunks, as: :chunkable, dependent: :destroy

  validates :title, presence: true

  def chunkable_s
    content
  end

  def chunkable_separators
    ["\n# ", "\n## ", "\n### "]
  end
end