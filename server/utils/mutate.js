export const mutate = (Model, id, change) =>
  Model.findByIdAndUpdate(id, change, { new: true, runValidators: true });
