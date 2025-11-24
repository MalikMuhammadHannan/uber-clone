import { useClerk } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import CustomButton from "./CustomButton";

export const SignOutButton = () => {
  const { signOut, loaded } = useClerk();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace("/");
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    }
  };

  return (
    <CustomButton
      onPress={handleSignOut}
      isLoading={!loaded}
      title="Sign out"
    />
  );
};
