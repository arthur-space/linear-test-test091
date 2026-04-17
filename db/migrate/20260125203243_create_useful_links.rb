class CreateUsefulLinks < ActiveRecord::Migration[7.2]
  def change
    create_table :useful_links do |t|
      t.string :title
      t.string :url
      t.integer :position

      t.timestamps
    end
  end
end
