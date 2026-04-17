require 'rails_helper'

RSpec.describe Note, type: :model do
  it "is valid with valid attributes" do
    note = Note.new(title: "Test Note", content: "Some content")
    expect(note).to be_valid
  end

  it "is invalid without a title" do
    note = Note.new(content: "Some content")
    expect(note).not_to be_valid
  end
end
