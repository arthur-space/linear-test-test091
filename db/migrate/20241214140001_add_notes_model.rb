class AddNotesModel < ActiveRecord::Migration[7.2]
  def change
    create_table :notes do |t|
      t.string :title
      t.string :priority
      t.string :status
      t.text :short_info
      t.text :content

      t.timestamps
    end
  end
end
