export function FuncRating(data: number): string {
  if (data >= 0 && data < 5) {
    return "red-rating";
  } else if (data >= 5 && data < 7) {
    return "grey-rating";
  } else if (data >= 7 && data < 7.5) {
    return "green-rating";
  } else if (data >= 7.5) {
    return "gold-rating";
  } else {
    return "";
  }
}
