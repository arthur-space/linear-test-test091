class NotesController < ApplicationController
  skip_before_action :verify_authenticity_token, only: [:create]
  def index
    if params[:search_by].present?
      data = Note.where(id: Note.search(params[:search_by]).first.id)
    else
      data = Note.all
    end

    render json: data, status: 200
  end

  def show
    note = Note.find(params[:id])
    render json: note, status: 200
  end

  def create
    note = Note.create(note_params)
    note.chunk!
    render json: note, status: 200
  end

  private

  def note_params
    params.permit(:title, :content, :priority, :status, :short_info)
  end

  def summarize_chunks(chunks, client)
    summaries = chunks.flat_map do |chunk|
      summarize_result(chunk, client)
    end.join(" ")

    resumarize(summaries, client).join("\n")
  end

  def resumarize(summaries, client)
    summarize_result(summaries, client)
  end

  def summarize_result(chunk, client)
    response = client.completions(
      parameters: {
        model: "gpt-3.5-turbo-instruct",
        prompt: chunks_prompt(chunk),
        max_tokens: 200
      }
    )

    response["choices"].map{ |choice| choice["text"] }
  end

  def chunks_prompt(content)
    <<~PROMPT
      Describe what is going on in this content and give summary in several sentences.

      TEXT: #{content}
      SUMMARY:
    PROMPT
  end
end
