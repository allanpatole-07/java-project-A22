import java.util.Scanner;

public class EligibilityValidator {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Collect user details
        System.out.print("Enter your age: ");
        int age = scanner.nextInt();
        scanner.nextLine(); // consume newline

        System.out.print("Are you a citizen? (Yes/No): ");
        String citizen = scanner.nextLine().trim();

        System.out.print("Enter your annual income: ");
        double income = scanner.nextDouble();
        scanner.nextLine();

        System.out.print("Do you have a criminal record? (Yes/No): ");
        String criminalRecord = scanner.nextLine().trim();

        // Validate eligibility
        boolean isEligible = true;

        if (age < 18) {
            System.out.println("❌ You must be at least 18 years old.");
            isEligible = false;
        }

        if (!citizen.equalsIgnoreCase("Yes")) {
            System.out.println("❌ Citizenship is required.");
            isEligible = false;
        }

        if (income < 30000) {
            System.out.println("❌ Minimum income requirement is 30,000.");
            isEligible = false;
        }

        if (criminalRecord.equalsIgnoreCase("Yes")) {
            System.out.println("❌ Applicants must have no criminal record.");
            isEligible = false;
        }

        // Final result
        if (isEligible) {
            System.out.println("\n✅ Congratulations! You are eligible.");
        } else {
            System.out.println("\n⚠️ You are not eligible based on the above criteria.");
        }

        scanner.close();
    }
}
