import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Login = () => {
  return (
    <div className="flex h-screen w-screen justify-center items-center">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>
            Please enter Email and Password to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <Label className="block mb-2">Email ID</Label>
            <Input type="email" placeholder="Email ID"></Input>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
