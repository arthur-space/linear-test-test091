class PerformanceController < ApplicationController
  skip_before_action :verify_authenticity_token
  before_action :development_only

  def execute
    code = params[:code]

    result = nil
    execution_time = nil

    ActiveRecord::Base.connection.transaction do
      start_time = Process.clock_gettime(Process::CLOCK_MONOTONIC)

      result = eval(code)

      execution_time =
        ((Process.clock_gettime(Process::CLOCK_MONOTONIC) - start_time) * 1000).round(2)

      raise ActiveRecord::Rollback
    end

    render json: {
      result: result,
      execution_time_ms: execution_time,
      rolled_back: true
    }
  rescue Exception => e
    render json: { error: e.message }, status: 400
  end

  private

  def development_only
    head :forbidden unless Rails.env.development?
  end
end
