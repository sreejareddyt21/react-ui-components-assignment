import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  argTypes: {
    variant: { control: { type: "select" }, options: ["filled", "outlined", "ghost"] },
    size: { control: { type: "select" }, options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    error: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

// Default InputField
export const Default: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    helperText: "This is a helper text",
    variant: "outlined",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "Default InputField showing label, placeholder, and helper text.",
      },
    },
  },
};

// Error InputField
export const Error: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    error: "Invalid email address",
    variant: "outlined",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "InputField showing an error message when the input is invalid.",
      },
    },
  },
};

// Disabled InputField
export const Disabled: Story = {
  args: {
    label: "Username",
    placeholder: "Disabled input",
    disabled: true,
    variant: "filled",
    size: "md",
  },
  parameters: {
    docs: {
      description: {
        story: "Disabled InputField which cannot be edited by the user.",
      },
    },
  },
};


