# -*- coding: utf-8 -*-
"""
CrystalView - Main GUI Frame
==============================
Builds the primary application window with a directory browser,
a rich-text viewer, and a status-bar menu.

Author: Devendra Singh Negi, Uppsala University, Sweden
"""

import os
import sys

import wx
import wx.richtext as RichText

# ---------------------------------------------------------------------------
# Path setup
# ---------------------------------------------------------------------------
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.join(PROJECT_ROOT, "frontend")
IMAGES_DIR = os.path.join(FRONTEND_DIR, "Images")

if PROJECT_ROOT not in sys.path:
    sys.path.insert(0, PROJECT_ROOT)

from frontend.ui_theme import Theme, Fonts


# ═══════════════════════════════════════════════════════════════════════════
# Main application frame
# ═══════════════════════════════════════════════════════════════════════════

class CreateMainDialog(wx.Frame):
    """Primary application window for the CrystalView EMCD GUI."""

    # ------------------------------------------------------------------
    # Construction
    # ------------------------------------------------------------------
    def __init__(self):
        super().__init__(None, title="EMCD GUI - Electron Microscopy Circular Dichroism")
        self.Work_Folder = os.getcwd()
        self.Maximize()
        self.Window_Size_X, self.Window_Size_Y = wx.GetDisplaySize()
        self.Global_Font = Fonts.get_bold_font()

        self._setup_icon()
        self._setup_main_panel()
        self._setup_statusbar()
        self._setup_splitter()
        self._setup_left_panel()
        self._setup_right_panel()

        # Assemble layout
        self.Main_Box_Sizer.Add(self._h_sizer, proportion=1, flag=wx.EXPAND)
        self.Main_Panel.SetSizer(self.Main_Box_Sizer)

    # ------------------------------------------------------------------
    # UI setup helpers
    # ------------------------------------------------------------------
    def _setup_icon(self):
        icon_path = os.path.join(IMAGES_DIR, "TEM.jpeg")
        if os.path.exists(icon_path):
            self.SetIcon(wx.Icon(icon_path, wx.BITMAP_TYPE_JPEG))

    def _setup_main_panel(self):
        self.Main_Panel = wx.Panel(self)
        self.Main_Panel.SetBackgroundColour(wx.Colour(241, 245, 249))
        self.Main_Box_Sizer = wx.BoxSizer(wx.VERTICAL)

    def _setup_statusbar(self):
        self.Statusbar = self.CreateStatusBar(2)
        self.Statusbar.SetBackgroundColour(wx.Colour(30, 41, 59))
        self.Statusbar.SetMinHeight(52)

    def _setup_splitter(self):
        self._h_sizer = wx.BoxSizer(wx.HORIZONTAL)

        # Thin sidebar
        self.Side_Vertical_Panel = wx.Panel(self.Main_Panel, size=(48, self.Window_Size_Y))
        self.Side_Vertical_Panel.SetBackgroundColour(wx.Colour(30, 41, 59))

        # Splitter window
        self.Main_Splitter_Window = wx.SplitterWindow(
            self.Main_Panel, style=wx.SP_LIVE_UPDATE | wx.SP_NOBORDER
        )
        self.Left_Splitter_Panel = wx.Panel(self.Main_Splitter_Window)
        self.Left_Splitter_Panel.SetBackgroundColour(wx.Colour(248, 250, 252))

        self.Right_Splitter_Panel = wx.ScrolledWindow(self.Main_Splitter_Window)
        self.Right_Splitter_Panel.SetBackgroundColour(wx.WHITE)
        self.Right_Splitter_Panel.SetScrollbars(10, 10, 100, 500)

        self.Main_Splitter_Window.SetMinimumPaneSize(1)
        self.Main_Splitter_Window.SplitVertically(
            self.Left_Splitter_Panel, self.Right_Splitter_Panel, 260
        )

        # Arrow toggle button
        left_arrow = os.path.join(IMAGES_DIR, "left_arrow.jpeg")
        if os.path.exists(left_arrow):
            self.Split_arrow_button = wx.BitmapButton(
                self.Side_Vertical_Panel, -1,
                wx.Bitmap(left_arrow, wx.BITMAP_TYPE_JPEG),
                pos=(5, 10), name="LEFT_DIRECTION",
            )
        else:
            self.Split_arrow_button = wx.Button(
                self.Side_Vertical_Panel, -1, "\u25C0",
                pos=(5, 10), size=(35, 35), name="LEFT_DIRECTION",
            )
            self.Split_arrow_button.SetBackgroundColour(Theme.get_wx_color(Theme.PRIMARY))
            self.Split_arrow_button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_LIGHT))

        self.Split_arrow_button.Bind(wx.EVT_BUTTON, self._on_split_arrow)

        self._h_sizer.Add(self.Side_Vertical_Panel, flag=wx.EXPAND)
        self._h_sizer.Add(self.Main_Splitter_Window, proportion=1, flag=wx.EXPAND)

    def _setup_left_panel(self):
        sizer = wx.BoxSizer(wx.VERTICAL)
        self.Directory_Tree = wx.GenericDirCtrl(self.Left_Splitter_Panel, -1, dir=os.getcwd())
        self.Directory_Tree.SetBackgroundColour(Theme.get_wx_color(Theme.BG_LIGHT))
        sizer.Add(self.Directory_Tree, proportion=1, flag=wx.EXPAND | wx.ALL, border=2)
        self.Left_Splitter_Panel.SetSizer(sizer)

        self.Dir_Name = self.Directory_Tree.GetTreeCtrl()
        self.Dir_Name.Bind(wx.EVT_TREE_SEL_CHANGED, self._on_directory_tree)

    def _setup_right_panel(self):
        sizer = wx.BoxSizer(wx.VERTICAL)
        self.Richtext_right_splitter_panel = RichText.RichTextCtrl(
            self.Right_Splitter_Panel, -1, style=wx.TE_MULTILINE, name="Rich_Text"
        )
        sizer.Add(self.Richtext_right_splitter_panel, proportion=1, flag=wx.EXPAND, border=1)
        self.Right_Splitter_Panel.SetSizer(sizer)

        # Default text formatting
        rt = self.Richtext_right_splitter_panel
        rt.BeginFont(self.Global_Font)
        rt.BeginTextColour(wx.BLACK)
        rt.BeginFontSize(10)
        rt.BeginLeftIndent(10)
        rt.BeginAlignment(wx.TEXT_ALIGNMENT_LEFT)
        rt.BeginLineSpacing(12)
        rt.SetMargins((40, 40))

    # ------------------------------------------------------------------
    # Statusbar menu (called after __init__)
    # ------------------------------------------------------------------
    def create_statusbar_menu(self):
        """Add CALCULATIONS and EXIT buttons to the status bar."""
        half_w = self.Window_Size_X // 2

        self.Show_Menu_Button = wx.Button(
            self.Statusbar, -1, "\U0001F52C  CALCULATIONS",
            pos=(half_w - 100, 10), size=(180, 38),
        )
        self.Show_Menu_Button.SetBackgroundColour(Theme.get_wx_color(Theme.ACCENT))
        self.Show_Menu_Button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_PRIMARY))
        self.Show_Menu_Button.SetFont(Fonts.get_bold_font())
        self.Show_Menu_Button.Bind(wx.EVT_BUTTON, self._on_show_menu)

        self.Exit_Button = wx.Button(
            self.Statusbar, -1, "\u2715  EXIT",
            pos=(self.Window_Size_X - 110, 10), size=(95, 38),
        )
        self.Exit_Button.SetBackgroundColour(Theme.get_wx_color(Theme.ERROR))
        self.Exit_Button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_LIGHT))
        self.Exit_Button.SetFont(Fonts.get_bold_font())
        self.Exit_Button.Bind(wx.EVT_BUTTON, self._on_exit)

    # Keep the old name as an alias for backward compatibility
    Create_Menu_On_StatusBar = create_statusbar_menu

    # ------------------------------------------------------------------
    # Event handlers
    # ------------------------------------------------------------------
    def _on_exit(self, event):
        wx.Exit()
        event.Skip()

    def _on_show_menu(self, event):
        import frontend.Make_Menus.Make_Main_Menu as Main_Menu
        Main_Menu.MakeOptionMenu().show_menu()
        event.Skip()

    def _on_directory_tree(self, event):
        """Display the selected file in the rich-text panel."""
        self.Richtext_right_splitter_panel.Clear()
        item = event.GetItem()
        full_path = self.Directory_Tree.GetFilePath()
        filename = self.Dir_Name.GetItemText(item)

        if filename.endswith(("py", "struct", "txt")):
            self._load_text_file(full_path, filename)
        elif filename.endswith(("png", "jpeg")):
            self.Statusbar.SetStatusText(f"Chosen Image : {filename}")
            self.Richtext_right_splitter_panel.AddImage(
                wx.Image(filename, wx.BITMAP_TYPE_ANY)
            )
        else:
            dlg = wx.MessageDialog(self, "Select a text or image file", "Message", wx.OK)
            dlg.ShowModal()
            dlg.Destroy()

        event.Skip()

    def _load_text_file(self, path, filename):
        """Try reading a text file with UTF-8, fall back to latin-1."""
        for encoding in ("utf-8", "latin-1"):
            try:
                with open(path, "r", encoding=encoding) as fh:
                    self.Richtext_right_splitter_panel.WriteText(fh.read())
                self.Statusbar.SetStatusText(f"Chosen File : {filename}")
                return
            except UnicodeDecodeError:
                continue
            except Exception as exc:
                self._show_error(f"Error reading file: {exc}")
                return
        self._show_error("Could not decode file with any known encoding.")

    def _on_split_arrow(self, event):
        """Toggle the directory panel open / closed."""
        name = self.Split_arrow_button.GetName()
        left_arrow = os.path.join(IMAGES_DIR, "left_arrow.jpeg")
        right_arrow = os.path.join(IMAGES_DIR, "right_arrow.jpeg")

        if name == "LEFT_DIRECTION":
            self.Main_Splitter_Window.SetSashPosition(1)
            if os.path.exists(right_arrow):
                self.Split_arrow_button.SetBitmap(wx.Bitmap(right_arrow, wx.BITMAP_TYPE_JPEG))
            self.Split_arrow_button.SetName("RIGHT_DIRECTION")
        else:
            self.Split_arrow_button.SetName("LEFT_DIRECTION")
            if os.path.exists(left_arrow):
                self.Split_arrow_button.SetBitmap(wx.Bitmap(left_arrow, wx.BITMAP_TYPE_JPEG))
            self.Main_Splitter_Window.SetSashPosition(300)

        event.Skip()

    # ------------------------------------------------------------------
    # Utility
    # ------------------------------------------------------------------
    @staticmethod
    def _show_error(message):
        dlg = wx.MessageDialog(None, message, "File Error", wx.OK | wx.ICON_ERROR)
        dlg.ShowModal()
        dlg.Destroy()


# ═══════════════════════════════════════════════════════════════════════════
# Standalone execution
# ═══════════════════════════════════════════════════════════════════════════

# Backward-compatible alias
Create_Main_Dialog = CreateMainDialog

if __name__ == "__main__":
    app = wx.App()
    frame = CreateMainDialog()
    frame.create_statusbar_menu()
    frame.Show()
    app.MainLoop()