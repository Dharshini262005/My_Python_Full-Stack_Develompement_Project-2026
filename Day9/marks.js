export function calculateTotal(marks)
{
 return marks.reduce((total,mark)=>total+mark,0);
}
export function calculateAverage(marks)
{
    return calculateTotal(marks) / marks.length;
}
export function calculateStatus(marks)
{
    return marks.every(mark=> mark>=40)
    ? "P"
    : "RA"
}
export function calculateGrade(marks)
{
    if (marks.some(mark=> mark<40))
    {
        return "RA";
    }
    let average=calculateAverage(marks);
    if (average>=90) return "O++";
    if (average>=80) return "O";
    if (average>=75) return "D+";
    if (average>=70) return "D";
    if (average>=60) return "A+";
    if (average>=50) return "A";
    if (average>=40) return "B";
    return "RA";      
}