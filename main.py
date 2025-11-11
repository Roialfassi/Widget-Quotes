"""
Inspirational Quotes App
A Kivy application that displays uplifting quotes to brighten your day
"""

from kivy.app import App
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.label import Label
from kivy.uix.button import Button
from kivy.uix.scrollview import ScrollView
from kivy.core.window import Window
from kivy.animation import Animation
from kivy.graphics import Color, RoundedRectangle
from kivy.uix.widget import Widget
import random
from quotes import QUOTES


class ColoredBackground(Widget):
    """Widget to create colored background"""
    pass


class QuoteDisplay(BoxLayout):
    """Main widget for displaying quotes"""

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.orientation = 'vertical'
        self.padding = 20
        self.spacing = 15

        # Set window background color
        Window.clearcolor = (0.95, 0.95, 1, 1)

        # Title
        title = Label(
            text='✨ Daily Inspiration ✨',
            font_size='28sp',
            size_hint=(1, 0.12),
            color=(0.2, 0.3, 0.7, 1),
            bold=True
        )
        self.add_widget(title)

        # Quote container with scroll view
        scroll_view = ScrollView(
            size_hint=(1, 0.68),
            do_scroll_x=False,
            do_scroll_y=True
        )

        # Quote label
        self.quote_label = Label(
            text='',
            font_size='22sp',
            color=(0.1, 0.1, 0.1, 1),
            halign='center',
            valign='middle',
            size_hint_y=None,
            markup=True,
            padding=(10, 10)
        )
        self.quote_label.bind(
            width=lambda *x: self.quote_label.setter('text_size')(self.quote_label, (self.quote_label.width - 20, None)),
            texture_size=lambda *x: self.quote_label.setter('height')(self.quote_label, self.quote_label.texture_size[1])
        )

        scroll_view.add_widget(self.quote_label)
        self.add_widget(scroll_view)

        # Button container
        button_layout = BoxLayout(
            orientation='horizontal',
            size_hint=(1, 0.2),
            spacing=10,
            padding=(10, 0)
        )

        # New Quote button
        self.new_quote_btn = Button(
            text='New Quote',
            font_size='20sp',
            background_color=(0.3, 0.6, 1, 1),
            background_normal='',
            bold=True,
            size_hint=(0.5, 1)
        )
        self.new_quote_btn.bind(on_press=self.show_new_quote)

        # Share button
        self.share_btn = Button(
            text='❤️ Like',
            font_size='20sp',
            background_color=(1, 0.4, 0.5, 1),
            background_normal='',
            bold=True,
            size_hint=(0.5, 1)
        )
        self.share_btn.bind(on_press=self.like_quote)

        button_layout.add_widget(self.new_quote_btn)
        button_layout.add_widget(self.share_btn)
        self.add_widget(button_layout)

        # Initialize with a random quote
        self.current_quote = None
        self.show_new_quote(None)

    def show_new_quote(self, instance):
        """Display a random quote with animation"""
        # Get a new random quote (different from current)
        new_quote = random.choice(QUOTES)
        while new_quote == self.current_quote and len(QUOTES) > 1:
            new_quote = random.choice(QUOTES)

        self.current_quote = new_quote

        # Animate the quote appearance
        self.quote_label.opacity = 0
        quote_text = f'[b]"{new_quote["quote"]}"[/b]\n\n'

        if 'tip' in new_quote:
            quote_text += f'[i]💡 Tip: {new_quote["tip"]}[/i]\n\n'

        if 'author' in new_quote:
            quote_text += f'- {new_quote["author"]}'

        self.quote_label.text = quote_text

        # Fade in animation
        anim = Animation(opacity=1, duration=0.5)
        anim.start(self.quote_label)

        # Button animation
        btn_anim = Animation(size_hint=(0.48, 0.9), duration=0.1) + Animation(size_hint=(0.5, 1), duration=0.1)
        btn_anim.start(self.new_quote_btn)

    def like_quote(self, instance):
        """Animate like button"""
        # Create a nice animation effect
        anim = Animation(background_color=(1, 0.2, 0.3, 1), duration=0.2) + \
               Animation(background_color=(1, 0.4, 0.5, 1), duration=0.2)
        anim.start(self.share_btn)


class InspirationalQuotesApp(App):
    """Main application class"""

    def build(self):
        self.title = 'Inspirational Quotes'
        self.icon = 'icon.png'  # You can add an icon file
        return QuoteDisplay()


if __name__ == '__main__':
    InspirationalQuotesApp().run()
