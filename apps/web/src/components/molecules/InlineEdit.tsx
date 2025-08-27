import { Card } from "@components/atoms";

export interface InlineEditProps {
  name: string;
  email: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  onKeyPress?: React.KeyboardEventHandler<HTMLDivElement>;
}

const InlineEdit: React.FC<InlineEditProps> = ({ name, email }) => {
  return (
    <Card>
      <label htmlFor="name">Name</label>
      <input id="name" />
      <label htmlFor="email">Email</label>
      <input id="email" type="email" />
    </Card>
  );
};

export default InlineEdit;
